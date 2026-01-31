import OpenAI from "openai";
import { db } from "../db";
import { 
  whatsappSettings, 
  whatsappLeads,
  businessAccounts,
  faqs,
  type WhatsappSettings,
  type InsertWhatsappLead
} from "@shared/schema";
import { eq, and, desc, sql } from "drizzle-orm";
import { vectorSearchService } from "./vectorSearchService";

interface ConversationMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export class WhatsappAutoReplyService {
  
  async generateAndSendReply(
    businessAccountId: string,
    senderPhone: string,
    userMessage: string,
    incomingMessageUuid?: string
  ): Promise<{ success: boolean; reply?: string; error?: string }> {
    try {
      console.log(`[WhatsApp Auto-Reply] Processing message from ${senderPhone}`);
      
      // Fetch fresh settings to ensure we have latest configuration
      const [settings] = await db
        .select()
        .from(whatsappSettings)
        .where(eq(whatsappSettings.businessAccountId, businessAccountId))
        .limit(1);
        
      if (!settings) {
        console.error(`[WhatsApp Auto-Reply] No WhatsApp settings found for business: ${businessAccountId}`);
        return { success: false, error: "WhatsApp settings not configured" };
      }
      
      if (settings.autoReplyEnabled !== "true") {
        console.log(`[WhatsApp Auto-Reply] Auto-reply disabled for business: ${businessAccountId}`);
        return { success: false, error: "Auto-reply is disabled" };
      }
      
      const businessAccount = await db.query.businessAccounts.findFirst({
        where: eq(businessAccounts.id, businessAccountId)
      });
      
      if (!businessAccount) {
        console.error(`[WhatsApp Auto-Reply] Business account not found: ${businessAccountId}`);
        return { success: false, error: "Business account not found" };
      }

      const apiKey = businessAccount.openaiApiKey || process.env.OPENAI_API_KEY;
      if (!apiKey) {
        console.error(`[WhatsApp Auto-Reply] No OpenAI API key available`);
        return { success: false, error: "No OpenAI API key configured" };
      }

      const conversationHistory = await this.getConversationHistory(businessAccountId, senderPhone);
      
      const businessContext = await this.buildBusinessContext(businessAccountId, userMessage);
      
      const aiReply = await this.generateAIResponse(
        apiKey,
        userMessage,
        conversationHistory,
        businessContext,
        settings.customPrompt || undefined,
        businessAccount.name || "the business"
      );
      
      if (!aiReply) {
        return { success: false, error: "Failed to generate AI response" };
      }
      
      const sendResult = await this.sendWhatsAppMessage(
        settings,
        senderPhone,
        aiReply,
        incomingMessageUuid
      );
      
      if (!sendResult.success) {
        console.error(`[WhatsApp Auto-Reply] Failed to send message: ${sendResult.error}`);
        return { success: false, error: sendResult.error };
      }
      
      await this.storeOutgoingMessage(businessAccountId, senderPhone, aiReply);
      
      console.log(`[WhatsApp Auto-Reply] Successfully sent reply to ${senderPhone}`);
      return { success: true, reply: aiReply };
      
    } catch (error) {
      console.error(`[WhatsApp Auto-Reply] Error:`, error);
      return { success: false, error: error instanceof Error ? error.message : "Unknown error" };
    }
  }

  private async getConversationHistory(
    businessAccountId: string, 
    senderPhone: string
  ): Promise<ConversationMessage[]> {
    const recentMessages = await db
      .select({
        rawMessage: whatsappLeads.rawMessage,
        direction: whatsappLeads.direction,
        receivedAt: whatsappLeads.receivedAt
      })
      .from(whatsappLeads)
      .where(
        and(
          eq(whatsappLeads.businessAccountId, businessAccountId),
          eq(whatsappLeads.senderPhone, senderPhone)
        )
      )
      .orderBy(desc(whatsappLeads.receivedAt))
      .limit(10);
    
    return recentMessages
      .reverse()
      .filter(msg => msg.rawMessage)
      .map(msg => ({
        role: (msg.direction === "outgoing" ? "assistant" : "user") as "user" | "assistant",
        content: msg.rawMessage || "",
        timestamp: msg.receivedAt
      }));
  }

  private async buildBusinessContext(
    businessAccountId: string,
    userMessage: string
  ): Promise<string> {
    let context = "";
    
    try {
      const searchResults = await vectorSearchService.search(
        userMessage,
        businessAccountId,
        5,
        0.3
      );
      
      if (searchResults.length > 0) {
        context += "Relevant knowledge base information:\n";
        for (const result of searchResults) {
          context += `- ${result.chunkText}\n`;
        }
        context += "\n";
      }
    } catch (error) {
      console.error(`[WhatsApp Auto-Reply] Vector search error:`, error);
    }
    
    try {
      const businessFaqs = await db
        .select({ question: faqs.question, answer: faqs.answer })
        .from(faqs)
        .where(eq(faqs.businessAccountId, businessAccountId))
        .limit(10);
      
      if (businessFaqs.length > 0) {
        context += "Frequently Asked Questions:\n";
        for (const faq of businessFaqs) {
          context += `Q: ${faq.question}\nA: ${faq.answer}\n\n`;
        }
      }
    } catch (error) {
      console.error(`[WhatsApp Auto-Reply] FAQ fetch error:`, error);
    }
    
    return context;
  }

  private async generateAIResponse(
    apiKey: string,
    userMessage: string,
    conversationHistory: ConversationMessage[],
    businessContext: string,
    customPrompt?: string,
    businessName: string = "the business"
  ): Promise<string | null> {
    try {
      const openai = new OpenAI({ apiKey });
      
      let systemPrompt = `You are a helpful AI assistant for ${businessName}, responding to customer inquiries via WhatsApp.

Guidelines:
- Be friendly, professional, and concise
- Keep responses brief (2-3 sentences max unless detailed info is needed)
- Use the business context provided to answer questions accurately
- If you don't know something, say so politely and offer to connect them with a human
- Don't make up information not provided in the context
- Use simple language appropriate for WhatsApp messaging

${businessContext ? `Business Context:\n${businessContext}` : ""}`;
      
      if (customPrompt) {
        systemPrompt += `\n\nAdditional Instructions:\n${customPrompt}`;
      }
      
      const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
        { role: "system", content: systemPrompt }
      ];
      
      for (const msg of conversationHistory.slice(-6)) {
        messages.push({
          role: msg.role,
          content: msg.content
        });
      }
      
      messages.push({ role: "user", content: userMessage });
      
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages,
        temperature: 0.7,
        max_tokens: 300,
      });
      
      return response.choices[0]?.message?.content || null;
      
    } catch (error) {
      console.error(`[WhatsApp Auto-Reply] OpenAI error:`, error);
      return null;
    }
  }

  private async sendWhatsAppMessage(
    settings: WhatsappSettings,
    recipientPhone: string,
    message: string,
    contextMessageId?: string
  ): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
      if (!settings.msg91AuthKey) {
        return { success: false, error: "MSG91 auth key not configured" };
      }
      
      if (!settings.msg91IntegratedNumberId) {
        return { success: false, error: "MSG91 integrated number ID not configured" };
      }
      
      const cleanPhone = recipientPhone.replace(/\D/g, "");
      
      // MSG91 session message API uses query parameters (per official docs)
      // Endpoint: https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/
      const params: Record<string, string> = {
        integrated_number: settings.msg91IntegratedNumberId,
        recipient_number: cleanPhone,
        content_type: "text",
        text: message
      };
      
      // Add context message_id if provided (for replying to specific messages)
      // Try multiple parameter variations that MSG91 might accept
      if (contextMessageId) {
        // Clean the UUID - remove the "_hello" suffix that MSG91 adds
        const cleanUuid = contextMessageId.replace(/_hello$/, '');
        params.message_id = cleanUuid;
      }
      
      const urlParams = new URLSearchParams(params);
      const url = `https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/?${urlParams.toString()}`;
      
      console.log(`[WhatsApp Auto-Reply] Sending to MSG91:`, {
        integrated_number: settings.msg91IntegratedNumberId,
        recipient_number: cleanPhone,
        content_type: "text",
        message_id: params.message_id || 'none',
        text: message.substring(0, 50) + (message.length > 50 ? '...' : '')
      });
      
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "accept": "application/json",
          "authkey": settings.msg91AuthKey,
          "content-type": "application/json"
        }
      });
      
      const responseData = await response.json();
      console.log(`[WhatsApp Auto-Reply] MSG91 response:`, responseData);
      
      if (responseData.status === 'fail' || responseData.hasError) {
        return { 
          success: false, 
          error: responseData.errors || responseData.message || `MSG91 error: ${response.status}` 
        };
      }
      
      return { 
        success: true, 
        messageId: responseData.data?.id || responseData.message_id 
      };
      
    } catch (error) {
      console.error(`[WhatsApp Auto-Reply] Send error:`, error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to send message" 
      };
    }
  }

  private async storeOutgoingMessage(
    businessAccountId: string,
    recipientPhone: string,
    message: string
  ): Promise<void> {
    try {
      const outgoingMessage: InsertWhatsappLead = {
        businessAccountId,
        senderPhone: recipientPhone,
        rawMessage: message,
        status: "message_only",
        direction: "outgoing",
        receivedAt: new Date()
      };
      
      await db.insert(whatsappLeads).values(outgoingMessage);
      console.log(`[WhatsApp Auto-Reply] Stored outgoing message for ${recipientPhone}`);
      
    } catch (error) {
      console.error(`[WhatsApp Auto-Reply] Failed to store outgoing message:`, error);
    }
  }
}

export const whatsappAutoReplyService = new WhatsappAutoReplyService();
