var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  accountGroupMembers: () => accountGroupMembers,
  accountGroups: () => accountGroups,
  aiSuggestions: () => aiSuggestions,
  analyzedPages: () => analyzedPages,
  appointments: () => appointments,
  businessAccounts: () => businessAccounts,
  cannedResponses: () => cannedResponses,
  categories: () => categories,
  conversationJourneys: () => conversationJourneys,
  conversations: () => conversations,
  demoPages: () => demoPages,
  faqs: () => faqs,
  insertAccountGroupMemberSchema: () => insertAccountGroupMemberSchema,
  insertAccountGroupSchema: () => insertAccountGroupSchema,
  insertAnalyzedPageSchema: () => insertAnalyzedPageSchema,
  insertAppointmentSchema: () => insertAppointmentSchema,
  insertBusinessAccountSchema: () => insertBusinessAccountSchema,
  insertCannedResponseSchema: () => insertCannedResponseSchema,
  insertCategorySchema: () => insertCategorySchema,
  insertConversationJourneySchema: () => insertConversationJourneySchema,
  insertConversationSchema: () => insertConversationSchema,
  insertDemoPageSchema: () => insertDemoPageSchema,
  insertFaqSchema: () => insertFaqSchema,
  insertJourneyStepSchema: () => insertJourneyStepSchema,
  insertLeadSchema: () => insertLeadSchema,
  insertMessageSchema: () => insertMessageSchema,
  insertPasswordResetTokenSchema: () => insertPasswordResetTokenSchema,
  insertProductCategorySchema: () => insertProductCategorySchema,
  insertProductRelationshipSchema: () => insertProductRelationshipSchema,
  insertProductSchema: () => insertProductSchema,
  insertProductTagSchema: () => insertProductTagSchema,
  insertPublicChatLinkSchema: () => insertPublicChatLinkSchema,
  insertQuestionBankEntrySchema: () => insertQuestionBankEntrySchema,
  insertScheduleTemplateSchema: () => insertScheduleTemplateSchema,
  insertSessionSchema: () => insertSessionSchema,
  insertSlotOverrideSchema: () => insertSlotOverrideSchema,
  insertSupportTicketSchema: () => insertSupportTicketSchema,
  insertTagSchema: () => insertTagSchema,
  insertTicketAttachmentSchema: () => insertTicketAttachmentSchema,
  insertTicketInsightSchema: () => insertTicketInsightSchema,
  insertTicketMessageSchema: () => insertTicketMessageSchema,
  insertTrainingDocumentSchema: () => insertTrainingDocumentSchema,
  insertUserSchema: () => insertUserSchema,
  insertVisitorSessionSchema: () => insertVisitorSessionSchema,
  insertWebsiteAnalysisSchema: () => insertWebsiteAnalysisSchema,
  insertWidgetSettingsSchema: () => insertWidgetSettingsSchema,
  journeyResponses: () => journeyResponses,
  journeySessions: () => journeySessions,
  journeySteps: () => journeySteps,
  leads: () => leads,
  messages: () => messages,
  passwordResetTokens: () => passwordResetTokens,
  productCategories: () => productCategories,
  productRelationships: () => productRelationships,
  productTags: () => productTags,
  products: () => products,
  publicChatLinks: () => publicChatLinks,
  questionBankEntries: () => questionBankEntries,
  scheduleTemplates: () => scheduleTemplates,
  sessions: () => sessions,
  slotOverrides: () => slotOverrides,
  supportTickets: () => supportTickets,
  tags: () => tags,
  ticketAttachments: () => ticketAttachments,
  ticketInsights: () => ticketInsights,
  ticketMessages: () => ticketMessages,
  trainingDocuments: () => trainingDocuments,
  users: () => users,
  visitorSessions: () => visitorSessions,
  websiteAnalysis: () => websiteAnalysis,
  widgetSettings: () => widgetSettings
});
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, numeric, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var businessAccounts, users, sessions, passwordResetTokens, conversations, messages, products, faqs, leads, questionBankEntries, widgetSettings, websiteAnalysis, analyzedPages, trainingDocuments, categories, tags, productCategories, productTags, productRelationships, scheduleTemplates, slotOverrides, appointments, demoPages, publicChatLinks, supportTickets, ticketMessages, ticketAttachments, cannedResponses, ticketInsights, conversationJourneys, journeySteps, journeyResponses, journeySessions, visitorSessions, aiSuggestions, accountGroups, accountGroupMembers, insertBusinessAccountSchema, insertUserSchema, insertSessionSchema, insertPasswordResetTokenSchema, insertConversationSchema, insertMessageSchema, insertProductSchema, insertFaqSchema, insertLeadSchema, insertQuestionBankEntrySchema, insertWidgetSettingsSchema, insertWebsiteAnalysisSchema, insertAnalyzedPageSchema, insertTrainingDocumentSchema, insertCategorySchema, insertTagSchema, insertProductCategorySchema, insertProductTagSchema, insertProductRelationshipSchema, insertScheduleTemplateSchema, insertSlotOverrideSchema, insertAppointmentSchema, insertDemoPageSchema, insertPublicChatLinkSchema, insertSupportTicketSchema, insertTicketMessageSchema, insertTicketAttachmentSchema, insertCannedResponseSchema, insertTicketInsightSchema, insertConversationJourneySchema, insertJourneyStepSchema, insertVisitorSessionSchema, insertAccountGroupSchema, insertAccountGroupMemberSchema;
var init_schema = __esm({
  "shared/schema.ts"() {
    "use strict";
    businessAccounts = pgTable("business_accounts", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull(),
      website: text("website").notNull(),
      // Mandatory website URL for the business
      description: text("description").default(""),
      openaiApiKey: text("openai_api_key"),
      // Business-specific OpenAI API key
      status: text("status").notNull().default("active"),
      // 'active' | 'suspended'
      shopifyAutoSyncEnabled: text("shopify_auto_sync_enabled").notNull().default("false"),
      // 'true' | 'false'
      shopifySyncFrequency: numeric("shopify_sync_frequency", { precision: 5, scale: 0 }).default("24"),
      // Sync frequency in hours (6, 12, 24, 48)
      shopifyLastSyncedAt: timestamp("shopify_last_synced_at"),
      // When products were last synced from Shopify
      shopifySyncStatus: text("shopify_sync_status").default("idle"),
      // 'idle' | 'syncing' | 'completed' | 'failed'
      shopifyEnabled: text("shopify_enabled").notNull().default("false"),
      // 'true' | 'false' - SuperAdmin toggle for Shopify features (text for consistency with other flags)
      appointmentsEnabled: text("appointments_enabled").notNull().default("false"),
      // 'true' | 'false' - SuperAdmin toggle for Appointment features (text for consistency with other flags)
      voiceModeEnabled: text("voice_mode_enabled").notNull().default("true"),
      // 'true' | 'false' - SuperAdmin toggle for Voice Mode feature (text for consistency with other flags)
      questionBankEnabled: text("question_bank_enabled").notNull().default("true"),
      // 'true' | 'false' - SuperAdmin toggle for Question Bank feature (text for consistency with other flags)
      autoResolutionEnabled: text("auto_resolution_enabled").notNull().default("true"),
      // 'true' | 'false' - Enable/disable autonomous support ticket resolution
      autoResolutionConfidence: numeric("auto_resolution_confidence", { precision: 3, scale: 0 }).default("75"),
      // 60-90% confidence threshold for auto-resolution
      escalationSensitivity: text("escalation_sensitivity").notNull().default("medium"),
      // 'low' | 'medium' | 'high' - How quickly to escalate to human
      humanOnlyCategories: text("human_only_categories").default(""),
      // Comma-separated categories that always go to human (e.g. "billing,refunds")
      // Nudge settings
      inactivityNudgeEnabled: text("inactivity_nudge_enabled").notNull().default("true"),
      // 'true' | 'false' - Show nudge if visitor is inactive during conversation
      inactivityNudgeDelay: numeric("inactivity_nudge_delay", { precision: 5, scale: 0 }).default("45"),
      // Delay in seconds before showing inactivity nudge
      inactivityNudgeMessage: text("inactivity_nudge_message").default("Still there? Let me know if you need any help!"),
      // Message to show for inactivity nudge
      proactiveNudgeEnabled: text("proactive_nudge_enabled").notNull().default("true"),
      // 'true' | 'false' - Show nudge to visitors who haven't started chatting
      proactiveNudgeDelay: numeric("proactive_nudge_delay", { precision: 5, scale: 0 }).default("15"),
      // Delay in seconds before showing proactive nudge
      proactiveNudgeMessage: text("proactive_nudge_message").default("Need help finding something? I'm here to assist!"),
      // Message to show for proactive nudge
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    users = pgTable("users", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      username: text("username").notNull().unique(),
      passwordHash: text("password_hash").notNull(),
      tempPassword: text("temp_password"),
      // Temporary password for viewing/copying
      tempPasswordExpiry: timestamp("temp_password_expiry"),
      // When temp password expires
      mustChangePassword: text("must_change_password").notNull().default("false"),
      // 'true' | 'false' - Force password change on next login
      role: text("role").notNull(),
      // 'super_admin' | 'business_user'
      businessAccountId: varchar("business_account_id").unique().references(() => businessAccounts.id, { onDelete: "cascade" }),
      // Unique constraint enforces 1:1 relationship (nulls allowed for superadmins)
      lastLoginAt: timestamp("last_login_at"),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    sessions = pgTable("sessions", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
      sessionToken: text("session_token").notNull().unique(),
      activeBusinessAccountId: varchar("active_business_account_id").references(() => businessAccounts.id, { onDelete: "set null" }),
      expiresAt: timestamp("expires_at").notNull(),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    passwordResetTokens = pgTable("password_reset_tokens", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
      token: text("token").notNull().unique(),
      expiresAt: timestamp("expires_at").notNull(),
      usedAt: timestamp("used_at"),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    conversations = pgTable("conversations", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").references(() => businessAccounts.id, { onDelete: "cascade" }),
      title: text("title").notNull().default("New Chat"),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    messages = pgTable("messages", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      conversationId: varchar("conversation_id").notNull().references(() => conversations.id, { onDelete: "cascade" }),
      role: text("role").notNull(),
      // 'user' or 'assistant'
      content: text("content").notNull(),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    products = pgTable("products", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      name: text("name").notNull(),
      description: text("description").notNull(),
      price: numeric("price", { precision: 10, scale: 2 }),
      imageUrl: text("image_url"),
      source: text("source").notNull().default("manual"),
      // 'manual' | 'shopify'
      shopifyProductId: text("shopify_product_id"),
      // Original Shopify product ID
      shopifyLastSyncedAt: timestamp("shopify_last_synced_at"),
      // When last synced from Shopify
      isEditable: text("is_editable").notNull().default("true"),
      // 'true' | 'false' - Whether user can edit this product
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    faqs = pgTable("faqs", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      question: text("question").notNull(),
      answer: text("answer").notNull(),
      category: text("category"),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    leads = pgTable("leads", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      name: text("name"),
      // Optional - customer may not provide name
      email: text("email"),
      // Optional - customer may provide only phone
      phone: text("phone"),
      // Optional - customer may provide only email
      message: text("message"),
      conversationId: varchar("conversation_id").references(() => conversations.id, { onDelete: "set null" }),
      // LeadSquared CRM sync tracking
      leadsquaredSyncStatus: text("leadsquared_sync_status"),
      // null | 'pending' | 'synced' | 'failed'
      leadsquaredSyncedAt: timestamp("leadsquared_synced_at"),
      // When was it synced to LeadSquared
      leadsquaredLeadId: text("leadsquared_lead_id"),
      // LeadSquared's lead ID after successful sync
      leadsquaredSyncError: text("leadsquared_sync_error"),
      // Error message if sync failed
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    questionBankEntries = pgTable("question_bank_entries", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      conversationId: varchar("conversation_id").references(() => conversations.id, { onDelete: "set null" }),
      // Optional - may be manually added
      messageId: varchar("message_id").references(() => messages.id, { onDelete: "set null" }),
      // Optional - may be manually added
      question: text("question").notNull(),
      // The actual question user asked
      aiResponse: text("ai_response"),
      // What AI attempted to answer
      userContext: text("user_context"),
      // Additional context (products mentioned, intent, etc.) as JSON
      status: text("status").notNull().default("new"),
      // 'new' | 'reviewing' | 'resolved'
      category: text("category"),
      // Optional tags for grouping (e.g., "pricing", "features", "technical")
      confidenceScore: numeric("confidence_score", { precision: 3, scale: 2 }),
      // 0.00-1.00 confidence score from AI
      notes: text("notes"),
      // Business user notes/comments
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    widgetSettings = pgTable("widget_settings", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().unique().references(() => businessAccounts.id, { onDelete: "cascade" }),
      chatColor: text("chat_color").notNull().default("#9333ea"),
      // Start color for gradient
      chatColorEnd: text("chat_color_end").notNull().default("#3b82f6"),
      // End color for gradient
      widgetHeaderText: text("widget_header_text").notNull().default("Hi Chroney"),
      // Customizable header text
      welcomeMessageType: text("welcome_message_type").notNull().default("custom"),
      // 'custom' | 'ai_generated'
      welcomeMessage: text("welcome_message").notNull().default("Hi! How can I help you today?"),
      buttonStyle: text("button_style").notNull().default("circular"),
      // 'circular' | 'rounded' | 'pill' | 'minimal'
      buttonAnimation: text("button_animation").notNull().default("pulse"),
      // 'pulse' | 'bounce' | 'glow' | 'none'
      personality: text("personality").notNull().default("friendly"),
      // 'friendly' | 'professional' | 'funny' | 'polite' | 'casual'
      currency: text("currency").notNull().default("USD"),
      customInstructions: text("custom_instructions"),
      // Natural language instructions for customizing Chroney's behavior
      cachedIntro: text("cached_intro"),
      // Cached AI-generated intro message to avoid regenerating on every page load
      appointmentBookingEnabled: text("appointment_booking_enabled").notNull().default("true"),
      // 'true' | 'false' - Master toggle for appointment booking feature
      shopifyStoreUrl: text("shopify_store_url"),
      // e.g., "mystore.myshopify.com"
      shopifyAccessToken: text("shopify_access_token"),
      // Private app access token (encrypted)
      twilioAccountSid: text("twilio_account_sid"),
      // Twilio Account SID for WhatsApp
      twilioAuthToken: text("twilio_auth_token"),
      // Twilio Auth Token for WhatsApp
      twilioWhatsappFrom: text("twilio_whatsapp_from"),
      // Twilio WhatsApp number (e.g., whatsapp:+14155238886)
      // Widget size customization
      widgetWidth: numeric("widget_width", { precision: 5, scale: 0 }).notNull().default("400"),
      // Widget width in pixels
      widgetHeight: numeric("widget_height", { precision: 5, scale: 0 }).notNull().default("600"),
      // Widget height in pixels
      widgetPosition: text("widget_position").notNull().default("bottom-right"),
      // 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
      bubbleSize: numeric("bubble_size", { precision: 3, scale: 0 }).notNull().default("60"),
      // Chat bubble button size in pixels
      sizePreset: text("size_preset").notNull().default("medium"),
      // 'small' | 'medium' | 'large' | 'custom'
      // Widget behavior
      autoOpenChat: text("auto_open_chat").notNull().default("false"),
      // 'true' | 'false' - Auto-open chat on page load
      // Lead training configuration (for Train Chroney page)
      leadTrainingConfig: jsonb("lead_training_config"),
      // Smart lead capture configuration: {fields: [{id, enabled, required, priority, captureStrategy}]} - each field has own timing strategy: 'smart'|'start'|'end'
      // Avatar customization
      avatarType: text("avatar_type").notNull().default("none"),
      // 'none' | 'preset-female-1' | 'preset-female-2' | 'preset-female-3' | 'preset-male-1' | 'preset-male-2' | 'preset-male-3' | 'custom'
      avatarUrl: text("avatar_url"),
      // Custom avatar URL (only used when avatarType is 'custom')
      // Voice Mode customization
      voiceSelection: text("voice_selection").notNull().default("shimmer"),
      // 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer' - OpenAI Realtime API voices
      voiceModeStyle: text("voice_mode_style").notNull().default("circular"),
      // 'circular' | 'morphing' | 'distorted' | 'angular' - Voice orb shape style
      chatMode: text("chat_mode").notNull().default("both"),
      // 'both' | 'chat-only' | 'voice-only' - Which modes are available in embedded widget
      // AI Conversation Starters
      conversationStarters: text("conversation_starters"),
      // JSON array of 3-5 suggested questions to help users start conversations ["Question 1?", "Question 2?", ...]
      conversationStartersEnabled: text("conversation_starters_enabled").notNull().default("true"),
      // 'true' | 'false' - Show/hide conversation starters in chat interface
      // Nudge settings
      inactivityNudgeEnabled: text("inactivity_nudge_enabled").notNull().default("true"),
      // 'true' | 'false' - Show nudge if visitor is inactive during conversation
      inactivityNudgeDelay: numeric("inactivity_nudge_delay", { precision: 5, scale: 0 }).notNull().default("45"),
      // Delay in seconds before showing inactivity nudge
      inactivityNudgeMessage: text("inactivity_nudge_message").notNull().default("Still there? Let me know if you need any help!"),
      // Message to show for inactivity nudge
      proactiveNudgeEnabled: text("proactive_nudge_enabled").notNull().default("true"),
      // 'true' | 'false' - Show nudge to visitors who haven't started chatting
      proactiveNudgeDelay: numeric("proactive_nudge_delay", { precision: 5, scale: 0 }).notNull().default("15"),
      // Delay in seconds before showing proactive nudge
      proactiveNudgeMessage: text("proactive_nudge_message").notNull().default("Need help finding something? I'm here to assist!"),
      // Message to show for proactive nudge
      // LeadSquared CRM Integration
      leadsquaredAccessKey: text("leadsquared_access_key"),
      // LeadSquared API Access Key
      leadsquaredSecretKey: text("leadsquared_secret_key"),
      // LeadSquared API Secret Key (encrypted)
      leadsquaredRegion: text("leadsquared_region"),
      // 'india' | 'us' | 'other'
      leadsquaredCustomHost: text("leadsquared_custom_host"),
      // Custom API host for 'other' region
      leadsquaredEnabled: text("leadsquared_enabled").notNull().default("false"),
      // 'true' | 'false' - Auto-sync leads to LeadSquared
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    websiteAnalysis = pgTable("website_analysis", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().unique().references(() => businessAccounts.id, { onDelete: "cascade" }),
      websiteUrl: text("website_url").notNull(),
      status: text("status").notNull().default("pending"),
      // 'pending' | 'analyzing' | 'completed' | 'failed'
      analyzedContent: text("analyzed_content"),
      // Structured JSON with extracted business information
      errorMessage: text("error_message"),
      // Store error if analysis fails
      lastAnalyzedAt: timestamp("last_analyzed_at"),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    analyzedPages = pgTable("analyzed_pages", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      pageUrl: text("page_url").notNull(),
      extractedContent: text("extracted_content"),
      analyzedAt: timestamp("analyzed_at").notNull().defaultNow(),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    trainingDocuments = pgTable("training_documents", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      filename: text("filename").notNull(),
      originalFilename: text("original_filename").notNull(),
      fileSize: numeric("file_size", { precision: 10, scale: 0 }).notNull(),
      // File size in bytes
      storageKey: text("storage_key").notNull(),
      // Path to stored file
      uploadStatus: text("upload_status").notNull().default("pending"),
      // 'pending' | 'processing' | 'completed' | 'failed'
      extractedText: text("extracted_text"),
      // Full text extracted from PDF
      summary: text("summary"),
      // AI-generated summary
      keyPoints: text("key_points"),
      // AI-generated key points as JSON array
      errorMessage: text("error_message"),
      // Error details if processing fails
      uploadedBy: varchar("uploaded_by").notNull().references(() => users.id, { onDelete: "cascade" }),
      processedAt: timestamp("processed_at"),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    categories = pgTable("categories", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      name: text("name").notNull(),
      description: text("description"),
      parentCategoryId: varchar("parent_category_id").references(() => categories.id, { onDelete: "cascade" }),
      // Self-referencing for hierarchy
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    tags = pgTable("tags", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      name: text("name").notNull(),
      color: text("color").default("#3b82f6"),
      // Optional color for visual organization
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    productCategories = pgTable("product_categories", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      productId: varchar("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
      categoryId: varchar("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    productTags = pgTable("product_tags", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      productId: varchar("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
      tagId: varchar("tag_id").notNull().references(() => tags.id, { onDelete: "cascade" }),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    productRelationships = pgTable("product_relationships", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      sourceProductId: varchar("source_product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
      targetProductId: varchar("target_product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
      relationshipType: text("relationship_type").notNull(),
      // 'cross_sell' | 'similar' | 'complement' | 'bundle'
      weight: numeric("weight", { precision: 3, scale: 2 }).default("1.00"),
      // Priority/strength of relationship (0-1)
      notes: text("notes"),
      // Optional notes about the relationship
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    scheduleTemplates = pgTable("schedule_templates", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      dayOfWeek: numeric("day_of_week", { precision: 1, scale: 0 }).notNull(),
      // 0=Sunday, 1=Monday, ..., 6=Saturday
      startTime: text("start_time").notNull(),
      // "09:00" (24-hour format)
      endTime: text("end_time").notNull(),
      // "17:00" (24-hour format)
      slotDurationMinutes: numeric("slot_duration_minutes", { precision: 3, scale: 0 }).notNull().default("30"),
      // Default 30-minute slots
      isActive: text("is_active").notNull().default("true"),
      // 'true' | 'false'
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    slotOverrides = pgTable("slot_overrides", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      slotDate: timestamp("slot_date").notNull(),
      // Specific date for this override
      slotTime: text("slot_time").notNull(),
      // "14:00" (24-hour format)
      durationMinutes: numeric("duration_minutes", { precision: 3, scale: 0 }).notNull().default("30"),
      isAvailable: text("is_available").notNull().default("true"),
      // 'true' = add slot, 'false' = block slot
      isAllDay: text("is_all_day").notNull().default("false"),
      // 'true' = block entire day, 'false' = specific time slot
      reason: text("reason"),
      // "Lunch break", "Extended hours", "Staff meeting", "Holiday", etc.
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    appointments = pgTable("appointments", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      conversationId: varchar("conversation_id").references(() => conversations.id, { onDelete: "set null" }),
      leadId: varchar("lead_id").references(() => leads.id, { onDelete: "set null" }),
      // Patient information
      patientName: text("patient_name").notNull(),
      patientPhone: text("patient_phone").notNull(),
      patientEmail: text("patient_email"),
      // Appointment timing
      appointmentDate: timestamp("appointment_date").notNull(),
      appointmentTime: text("appointment_time").notNull(),
      // "14:00" (24-hour format)
      durationMinutes: numeric("duration_minutes", { precision: 3, scale: 0 }).notNull().default("30"),
      // Status and metadata
      status: text("status").notNull().default("confirmed"),
      // 'confirmed' | 'cancelled' | 'completed' | 'no_show' | 'rescheduled'
      notes: text("notes"),
      // Patient's reason for visit or special requests
      cancellationReason: text("cancellation_reason"),
      reminderSentAt: timestamp("reminder_sent_at"),
      // When reminder was sent
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    demoPages = pgTable("demo_pages", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      token: text("token").notNull().unique(),
      // Unique token for public shareable link
      title: text("title"),
      // Optional custom title for the demo
      description: text("description"),
      // Optional description
      appearance: text("appearance"),
      // JSON for optional theme overrides: { accentColor, heroImageUrl, sectionsVisibility }
      isActive: text("is_active").notNull().default("true"),
      // 'true' | 'false'
      expiresAt: timestamp("expires_at"),
      // Optional expiry date for the demo page
      lastViewedAt: timestamp("last_viewed_at"),
      // Track when demo was last accessed
      createdBy: varchar("created_by").notNull().references(() => users.id, { onDelete: "cascade" }),
      // SuperAdmin who created it
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    publicChatLinks = pgTable("public_chat_links", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().unique().references(() => businessAccounts.id, { onDelete: "cascade" }),
      // One link per business account
      token: text("token").notNull().unique(),
      // Unique token for public shareable link
      isActive: text("is_active").notNull().default("true"),
      // 'true' | 'false' - Enable/disable the link
      password: text("password"),
      // Optional password for protected access
      lastAccessedAt: timestamp("last_accessed_at"),
      // Track when link was last used
      accessCount: numeric("access_count", { precision: 10, scale: 0 }).notNull().default("0"),
      // Number of times accessed
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    supportTickets = pgTable("support_tickets", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      ticketNumber: numeric("ticket_number", { precision: 10, scale: 0 }).notNull(),
      // Sequential ticket number for easy reference
      conversationId: varchar("conversation_id").references(() => conversations.id, { onDelete: "set null" }),
      // Optional link to original conversation
      // Customer information
      customerName: text("customer_name").notNull(),
      customerEmail: text("customer_email"),
      customerPhone: text("customer_phone"),
      // Ticket details
      subject: text("subject").notNull(),
      description: text("description").notNull(),
      // Status and priority
      status: text("status").notNull().default("open"),
      // 'open' | 'in_progress' | 'waiting_customer' | 'resolved' | 'closed'
      priority: text("priority").notNull().default("medium"),
      // 'low' | 'medium' | 'high' | 'urgent'
      category: text("category").notNull().default("general"),
      // 'technical' | 'billing' | 'feature_request' | 'bug_report' | 'complaint' | 'general'
      // AI-powered features
      aiPriority: text("ai_priority"),
      // AI-suggested priority
      aiCategory: text("ai_category"),
      // AI-suggested category
      sentimentScore: numeric("sentiment_score", { precision: 3, scale: 2 }),
      // -1.00 to 1.00 (negative to positive)
      emotionalState: text("emotional_state"),
      // 'happy' | 'neutral' | 'frustrated' | 'angry'
      churnRisk: text("churn_risk").notNull().default("low"),
      // 'low' | 'medium' | 'high' | 'critical'
      aiAnalysis: text("ai_analysis"),
      // JSON with AI insights, keywords, suggested actions
      aiDraftedResponse: text("ai_drafted_response"),
      // AI-generated suggested response
      // Auto-resolution tracking
      autoResolved: text("auto_resolved").notNull().default("false"),
      // 'true' | 'false' - Whether AI resolved without human intervention
      autoResolvedAt: timestamp("auto_resolved_at"),
      autoResolutionSummary: text("auto_resolution_summary"),
      // Summary of how AI resolved the issue
      // Assignment and workflow
      assignedTo: varchar("assigned_to").references(() => users.id, { onDelete: "set null" }),
      // Optional assignment to team member
      resolvedAt: timestamp("resolved_at"),
      closedAt: timestamp("closed_at"),
      // Customer satisfaction
      customerRating: numeric("customer_rating", { precision: 1, scale: 0 }),
      // 1-5 star rating
      customerFeedback: text("customer_feedback"),
      // Optional feedback from customer
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    ticketMessages = pgTable("ticket_messages", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      ticketId: varchar("ticket_id").notNull().references(() => supportTickets.id, { onDelete: "cascade" }),
      // Sender information
      senderId: varchar("sender_id"),
      // User ID or customer identifier (can be null for anonymous)
      senderType: text("sender_type").notNull(),
      // 'customer' | 'business_user' | 'ai' | 'system'
      senderName: text("sender_name").notNull(),
      senderEmail: text("sender_email"),
      // Message content
      message: text("message").notNull(),
      messageType: text("message_type").notNull().default("response"),
      // 'response' | 'internal_note' | 'status_update' | 'system'
      isInternal: text("is_internal").notNull().default("false"),
      // 'true' | 'false' - Internal notes not visible to customer
      // AI features
      aiDrafted: text("ai_drafted").notNull().default("false"),
      // 'true' | 'false' - Whether this was AI-generated
      aiConfidence: numeric("ai_confidence", { precision: 3, scale: 2 }),
      // 0.00 to 1.00 confidence score
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    ticketAttachments = pgTable("ticket_attachments", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      ticketId: varchar("ticket_id").notNull().references(() => supportTickets.id, { onDelete: "cascade" }),
      messageId: varchar("message_id").references(() => ticketMessages.id, { onDelete: "cascade" }),
      // Optional link to specific message
      // File information
      filename: text("filename").notNull(),
      originalFilename: text("original_filename").notNull(),
      fileSize: numeric("file_size", { precision: 10, scale: 0 }).notNull(),
      // File size in bytes
      storageKey: text("storage_key").notNull(),
      // Path to stored file
      mimeType: text("mime_type").notNull(),
      // Uploader information
      uploadedBy: varchar("uploaded_by"),
      // User ID or customer identifier
      uploaderType: text("uploader_type").notNull(),
      // 'customer' | 'business_user'
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    cannedResponses = pgTable("canned_responses", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      // Response details
      title: text("title").notNull(),
      // Short title/identifier
      content: text("content").notNull(),
      // Response template content
      category: text("category"),
      // Optional category for organization
      // Usage tracking
      useCount: numeric("use_count", { precision: 10, scale: 0 }).notNull().default("0"),
      lastUsedAt: timestamp("last_used_at"),
      createdBy: varchar("created_by").notNull().references(() => users.id, { onDelete: "cascade" }),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    ticketInsights = pgTable("ticket_insights", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      // Insight details
      insightType: text("insight_type").notNull(),
      // 'faq_suggestion' | 'trend_alert' | 'churn_warning' | 'product_issue' | 'policy_recommendation'
      title: text("title").notNull(),
      description: text("description").notNull(),
      priority: text("priority").notNull().default("medium"),
      // 'low' | 'medium' | 'high'
      // Supporting data
      relatedTicketIds: text("related_ticket_ids"),
      // JSON array of ticket IDs
      suggestedAction: text("suggested_action"),
      // AI-recommended action
      impact: text("impact"),
      // Estimated business impact
      // AI generation tracking
      aiGenerated: text("ai_generated").notNull().default("true"),
      // 'true' | 'false' - Whether this insight was AI-generated
      // Status tracking
      status: text("status").notNull().default("pending"),
      // 'pending' | 'reviewed' | 'applied' | 'dismissed'
      reviewedBy: varchar("reviewed_by").references(() => users.id, { onDelete: "set null" }),
      reviewedAt: timestamp("reviewed_at"),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    conversationJourneys = pgTable("conversation_journeys", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      // Journey details
      name: text("name").notNull(),
      // e.g., "Educational Counsellor", "Lead Qualification"
      description: text("description"),
      // Optional description of what this journey does
      templateType: text("template_type").notNull().default("custom"),
      // 'educational_counsellor' | 'lead_qualification' | 'appointment_booking' | 'product_discovery' | 'custom'
      // Status and behavior
      status: text("status").notNull().default("active"),
      // 'active' | 'inactive'
      isDefault: text("is_default").notNull().default("false"),
      // 'true' | 'false' - Whether this journey auto-starts for new conversations
      triggerMode: text("trigger_mode").notNull().default("manual"),
      // 'manual' | 'auto' | 'conditional'
      triggerKeywords: text("trigger_keywords"),
      // JSON array of keywords that trigger this journey (e.g., ["book appointment", "schedule meeting"])
      // Journey-specific AI training
      conversationalGuidelines: text("conversational_guidelines"),
      // Optional instructions for AI tone, acknowledgments, and conversational style specific to this journey
      // Usage tracking
      totalStarts: numeric("total_starts", { precision: 10, scale: 0 }).notNull().default("0"),
      totalCompletions: numeric("total_completions", { precision: 10, scale: 0 }).notNull().default("0"),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    journeySteps = pgTable("journey_steps", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      journeyId: varchar("journey_id").notNull().references(() => conversationJourneys.id, { onDelete: "cascade" }),
      // Step details
      stepOrder: numeric("step_order", { precision: 5, scale: 0 }).notNull(),
      // Order in sequence (0, 1, 2, ...)
      questionText: text("question_text").notNull(),
      // The question to ask user
      questionType: text("question_type").notNull().default("text"),
      // 'text' | 'multiple_choice' | 'yes_no' | 'number' | 'email' | 'phone'
      // Field configuration
      fieldName: text("field_name"),
      // Optional - field name for storing response (e.g., "budget", "interest_area")
      isRequired: text("is_required").notNull().default("false"),
      // 'true' | 'false' - Whether user must answer before continuing
      multipleChoiceOptions: text("multiple_choice_options"),
      // JSON array of options for multiple_choice type
      // Tool integration
      toolTrigger: text("tool_trigger"),
      // Optional tool to trigger after this step: 'capture_lead' | 'book_appointment' | 'get_products' | null
      toolParameters: text("tool_parameters"),
      // JSON object of tool parameters to pass
      // Branching logic (conditional routing)
      branchingCondition: text("branching_condition"),
      // JSON object: { "routes": [{ "matchType": "contains", "matchValue": "MBA", "targetStepId": "uuid", "label": "If MBA" }], "defaultNextStepId": null }
      // Help text and placeholders
      placeholderText: text("placeholder_text"),
      // Placeholder for input field
      helpText: text("help_text"),
      // Additional guidance for user
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    journeyResponses = pgTable("journey_responses", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      sessionId: varchar("session_id").notNull().references(() => journeySessions.id, { onDelete: "cascade" }),
      // Direct link to journey session
      journeyId: varchar("journey_id").notNull().references(() => conversationJourneys.id, { onDelete: "cascade" }),
      conversationId: varchar("conversation_id").notNull().references(() => conversations.id, { onDelete: "cascade" }),
      stepId: varchar("step_id").notNull().references(() => journeySteps.id, { onDelete: "cascade" }),
      response: text("response").notNull(),
      // User's answer to the question
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    journeySessions = pgTable("journey_sessions", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      journeyId: varchar("journey_id").notNull().references(() => conversationJourneys.id, { onDelete: "cascade" }),
      conversationId: varchar("conversation_id").notNull().references(() => conversations.id, { onDelete: "cascade" }),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      userId: varchar("user_id").notNull(),
      // User identifier (can be authenticated user or session-based ID)
      // Journey state
      currentStepIndex: numeric("current_step_index", { precision: 5, scale: 0 }).notNull().default("0"),
      completed: text("completed").notNull().default("false"),
      // 'true' | 'false'
      completedAt: timestamp("completed_at"),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    visitorSessions = pgTable("visitor_sessions", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      // Session identification
      sessionToken: text("session_token").notNull().unique(),
      // Unique token stored in visitor's browser
      // Visitor metadata
      pageUrl: text("page_url"),
      // Which page they were on
      referrer: text("referrer"),
      // How they found the site
      utmSource: text("utm_source"),
      // UTM campaign source
      utmMedium: text("utm_medium"),
      // UTM campaign medium
      utmCampaign: text("utm_campaign"),
      // UTM campaign name
      // Device info
      deviceType: text("device_type"),
      // 'desktop' | 'mobile' | 'tablet'
      browser: text("browser"),
      // Browser name
      os: text("os"),
      // Operating system
      userAgent: text("user_agent"),
      // Full user agent string
      // Location (from IP geolocation, IP not stored)
      country: text("country"),
      city: text("city"),
      timezone: text("timezone"),
      // Engagement metrics
      widgetOpened: text("widget_opened").notNull().default("false"),
      // 'true' | 'false' - Did they open the chat
      messagesCount: numeric("messages_count", { precision: 10, scale: 0 }).notNull().default("0"),
      // Number of messages sent
      convertedToLead: text("converted_to_lead").notNull().default("false"),
      // 'true' | 'false' - Did they become a lead
      // Session timing
      sessionStartedAt: timestamp("session_started_at").notNull().defaultNow(),
      lastSeenAt: timestamp("last_seen_at").notNull().defaultNow(),
      sessionDurationSeconds: numeric("session_duration_seconds", { precision: 10, scale: 0 }).notNull().default("0"),
      // Linked records
      conversationId: varchar("conversation_id").references(() => conversations.id, { onDelete: "set null" }),
      leadId: varchar("lead_id").references(() => leads.id, { onDelete: "set null" }),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    aiSuggestions = pgTable("ai_suggestions", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      // Suggestion details
      type: text("type").notNull(),
      // 'faq', 'training', 'journey', 'product', 'personality'
      title: text("title").notNull(),
      description: text("description").notNull(),
      suggestedContent: jsonb("suggested_content"),
      // The actual FAQ/instruction/journey template/etc
      // Supporting data
      conversationCount: numeric("conversation_count", { precision: 10, scale: 0 }).default("0"),
      // How many conversations led to this
      confidence: numeric("confidence", { precision: 5, scale: 2 }).default("0"),
      // AI confidence 0-100
      priority: text("priority").default("medium"),
      // 'high', 'medium', 'low'
      // Supporting evidence
      exampleQuestions: jsonb("example_questions"),
      // Array of example questions that led to this suggestion
      conversationIds: jsonb("conversation_ids"),
      // Array of conversation IDs that support this
      // Status
      status: text("status").notNull().default("pending"),
      // 'pending', 'accepted', 'dismissed'
      acceptedAt: timestamp("accepted_at"),
      acceptedBy: varchar("accepted_by").references(() => users.id, { onDelete: "set null" }),
      dismissedAt: timestamp("dismissed_at"),
      dismissedBy: varchar("dismissed_by").references(() => users.id, { onDelete: "set null" }),
      dismissReason: text("dismiss_reason"),
      // Impact tracking (populated after acceptance)
      impactMetrics: jsonb("impact_metrics"),
      // { questionsReduced: 10, satisfactionIncrease: 5, etc }
      implementedId: varchar("implemented_id"),
      // ID of created FAQ/training/etc
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    accountGroups = pgTable("account_groups", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull(),
      // Group name (e.g., "My Businesses", "Company Group")
      ownerUserId: varchar("owner_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
      // The user who owns/created this group
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    accountGroupMembers = pgTable("account_group_members", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      groupId: varchar("group_id").notNull().references(() => accountGroups.id, { onDelete: "cascade" }),
      businessAccountId: varchar("business_account_id").notNull().references(() => businessAccounts.id, { onDelete: "cascade" }),
      isPrimary: text("is_primary").notNull().default("false"),
      // 'true' | 'false' - Is this the primary account for the group
      addedAt: timestamp("added_at").notNull().defaultNow()
    });
    insertBusinessAccountSchema = createInsertSchema(businessAccounts).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertUserSchema = createInsertSchema(users).omit({
      id: true,
      tempPassword: true,
      tempPasswordExpiry: true,
      mustChangePassword: true,
      lastLoginAt: true,
      createdAt: true
    });
    insertSessionSchema = createInsertSchema(sessions).omit({
      id: true,
      createdAt: true
    });
    insertPasswordResetTokenSchema = createInsertSchema(passwordResetTokens).omit({
      id: true,
      usedAt: true,
      createdAt: true
    });
    insertConversationSchema = createInsertSchema(conversations).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertMessageSchema = createInsertSchema(messages).omit({
      id: true,
      createdAt: true
    });
    insertProductSchema = createInsertSchema(products).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertFaqSchema = createInsertSchema(faqs).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertLeadSchema = createInsertSchema(leads).omit({
      id: true,
      createdAt: true
    });
    insertQuestionBankEntrySchema = createInsertSchema(questionBankEntries).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertWidgetSettingsSchema = createInsertSchema(widgetSettings).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertWebsiteAnalysisSchema = createInsertSchema(websiteAnalysis).omit({
      id: true,
      createdAt: true,
      updatedAt: true,
      lastAnalyzedAt: true
    });
    insertAnalyzedPageSchema = createInsertSchema(analyzedPages).omit({
      id: true,
      createdAt: true,
      analyzedAt: true
    });
    insertTrainingDocumentSchema = createInsertSchema(trainingDocuments).omit({
      id: true,
      createdAt: true,
      updatedAt: true,
      processedAt: true
    });
    insertCategorySchema = createInsertSchema(categories).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertTagSchema = createInsertSchema(tags).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertProductCategorySchema = createInsertSchema(productCategories).omit({
      id: true,
      createdAt: true
    });
    insertProductTagSchema = createInsertSchema(productTags).omit({
      id: true,
      createdAt: true
    });
    insertProductRelationshipSchema = createInsertSchema(productRelationships).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertScheduleTemplateSchema = createInsertSchema(scheduleTemplates).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertSlotOverrideSchema = createInsertSchema(slotOverrides).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertAppointmentSchema = createInsertSchema(appointments).omit({
      id: true,
      createdAt: true,
      updatedAt: true,
      reminderSentAt: true
    });
    insertDemoPageSchema = createInsertSchema(demoPages).omit({
      id: true,
      token: true,
      createdAt: true,
      updatedAt: true,
      lastViewedAt: true
    });
    insertPublicChatLinkSchema = createInsertSchema(publicChatLinks).omit({
      id: true,
      token: true,
      createdAt: true,
      updatedAt: true,
      lastAccessedAt: true,
      accessCount: true
    });
    insertSupportTicketSchema = createInsertSchema(supportTickets).omit({
      id: true,
      ticketNumber: true,
      createdAt: true,
      updatedAt: true,
      autoResolvedAt: true,
      resolvedAt: true,
      closedAt: true
    });
    insertTicketMessageSchema = createInsertSchema(ticketMessages).omit({
      id: true,
      createdAt: true
    });
    insertTicketAttachmentSchema = createInsertSchema(ticketAttachments).omit({
      id: true,
      createdAt: true
    });
    insertCannedResponseSchema = createInsertSchema(cannedResponses).omit({
      id: true,
      createdAt: true,
      updatedAt: true,
      useCount: true,
      lastUsedAt: true
    });
    insertTicketInsightSchema = createInsertSchema(ticketInsights).omit({
      id: true,
      createdAt: true,
      updatedAt: true,
      reviewedAt: true
    });
    insertConversationJourneySchema = createInsertSchema(conversationJourneys).omit({
      id: true,
      businessAccountId: true,
      totalStarts: true,
      totalCompletions: true,
      createdAt: true,
      updatedAt: true
    });
    insertJourneyStepSchema = createInsertSchema(journeySteps).omit({
      id: true,
      journeyId: true,
      createdAt: true,
      updatedAt: true
    });
    insertVisitorSessionSchema = createInsertSchema(visitorSessions).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertAccountGroupSchema = createInsertSchema(accountGroups).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertAccountGroupMemberSchema = createInsertSchema(accountGroupMembers).omit({
      id: true,
      addedAt: true
    });
  }
});

// server/db.ts
var db_exports = {};
__export(db_exports, {
  db: () => db,
  pool: () => pool
});
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
var pool, db;
var init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    neonConfig.webSocketConstructor = ws;
    if (!process.env.DATABASE_URL) {
      throw new Error(
        "DATABASE_URL must be set. Did you forget to provision a database?"
      );
    }
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db = drizzle({ client: pool, schema: schema_exports });
  }
});

// server/storage.ts
var storage_exports = {};
__export(storage_exports, {
  DatabaseStorage: () => DatabaseStorage,
  storage: () => storage
});
import { eq, desc, count, inArray, sql as sql2, and, or, gte, lte, ilike } from "drizzle-orm";
var DatabaseStorage, storage;
var init_storage = __esm({
  "server/storage.ts"() {
    "use strict";
    init_schema();
    init_db();
    DatabaseStorage = class {
      // User methods
      async getUser(id) {
        const [user] = await db.select().from(users).where(eq(users.id, id));
        return user || void 0;
      }
      async getUserByUsername(username) {
        const [user] = await db.select().from(users).where(eq(users.username, username));
        return user || void 0;
      }
      async getUserByBusinessAccountId(businessAccountId) {
        const [user] = await db.select().from(users).where(eq(users.businessAccountId, businessAccountId));
        return user || void 0;
      }
      async getUserByUsernameAndRole(username, role) {
        const [user] = await db.select().from(users).where(
          and(eq(users.username, username), eq(users.role, role))
        );
        return user || void 0;
      }
      async getSuperadmins() {
        return await db.select().from(users).where(eq(users.role, "super_admin"));
      }
      async createUser(insertUser) {
        const [user] = await db.insert(users).values(insertUser).returning();
        return user;
      }
      async createUserWithTempPassword(insertUser) {
        const [user] = await db.insert(users).values(insertUser).returning();
        return user;
      }
      async updateUserLastLogin(id) {
        await db.update(users).set({ lastLoginAt: /* @__PURE__ */ new Date() }).where(eq(users.id, id));
      }
      async updateUserPassword(id, passwordHash) {
        await db.update(users).set({
          passwordHash,
          tempPassword: null,
          tempPasswordExpiry: null,
          mustChangePassword: "false"
        }).where(eq(users.id, id));
      }
      async updateUser(id, updates) {
        const [user] = await db.update(users).set(updates).where(eq(users.id, id)).returning();
        return user;
      }
      async resetUserPassword(id, passwordHash, tempPassword, tempPasswordExpiry) {
        const [user] = await db.update(users).set({
          passwordHash,
          tempPassword,
          tempPasswordExpiry,
          mustChangePassword: "true"
        }).where(eq(users.id, id)).returning();
        return user;
      }
      async clearTempPassword(id) {
        await db.update(users).set({
          tempPassword: null,
          tempPasswordExpiry: null,
          mustChangePassword: "false"
        }).where(eq(users.id, id));
      }
      async getAllUsers() {
        return await db.select().from(users).orderBy(desc(users.createdAt));
      }
      async getUsersByBusinessAccount(businessAccountId) {
        return await db.select().from(users).where(eq(users.businessAccountId, businessAccountId));
      }
      // Business Account methods
      async createBusinessAccount(insertAccount) {
        const [account] = await db.insert(businessAccounts).values(insertAccount).returning();
        return account;
      }
      async getBusinessAccount(id) {
        const [account] = await db.select().from(businessAccounts).where(eq(businessAccounts.id, id));
        return account || void 0;
      }
      async getAllBusinessAccounts() {
        return await db.select().from(businessAccounts).orderBy(desc(businessAccounts.createdAt));
      }
      async updateBusinessAccount(id, updates) {
        const [account] = await db.update(businessAccounts).set({ ...updates, updatedAt: /* @__PURE__ */ new Date() }).where(eq(businessAccounts.id, id)).returning();
        return account;
      }
      async updateBusinessAccountDescription(id, description) {
        const [account] = await db.update(businessAccounts).set({ description, updatedAt: /* @__PURE__ */ new Date() }).where(eq(businessAccounts.id, id)).returning();
        return account;
      }
      async updateBusinessAccountStatus(id, status) {
        const [account] = await db.update(businessAccounts).set({ status, updatedAt: /* @__PURE__ */ new Date() }).where(eq(businessAccounts.id, id)).returning();
        return account;
      }
      async updateBusinessAccountFeatures(id, features) {
        const [account] = await db.update(businessAccounts).set({ ...features, updatedAt: /* @__PURE__ */ new Date() }).where(eq(businessAccounts.id, id)).returning();
        if (!account) {
          throw new Error("Business account not found");
        }
        return account;
      }
      async updateBusinessAccountOpenAIKey(id, apiKey) {
        const [account] = await db.update(businessAccounts).set({ openaiApiKey: apiKey, updatedAt: /* @__PURE__ */ new Date() }).where(eq(businessAccounts.id, id)).returning();
        if (!account) {
          throw new Error("Business account not found");
        }
        return account;
      }
      async updateBusinessAccountAutonomousSettings(id, settings) {
        const [account] = await db.update(businessAccounts).set({ ...settings, updatedAt: /* @__PURE__ */ new Date() }).where(eq(businessAccounts.id, id)).returning();
        if (!account) {
          throw new Error("Business account not found");
        }
        return account;
      }
      async getBusinessAnalytics(businessAccountId) {
        let accountsQuery = db.select().from(businessAccounts);
        if (businessAccountId) {
          accountsQuery = accountsQuery.where(eq(businessAccounts.id, businessAccountId));
        }
        const accounts = await accountsQuery.orderBy(desc(businessAccounts.createdAt));
        const analyticsPromises = accounts.map(async (account) => {
          const accountUsers = await db.select({
            count: count(),
            maxLastLogin: sql2`MAX(${users.lastLoginAt})`
          }).from(users).where(eq(users.businessAccountId, account.id));
          const businessUsers = await db.select({
            id: users.id,
            username: users.username,
            lastLoginAt: users.lastLoginAt,
            createdAt: users.createdAt
          }).from(users).where(eq(users.businessAccountId, account.id)).orderBy(desc(users.lastLoginAt));
          const leadCount = await db.select({ count: count() }).from(leads).where(eq(leads.businessAccountId, account.id));
          const conversationCount = await db.select({ count: count() }).from(conversations).where(eq(conversations.businessAccountId, account.id));
          const productCount = await db.select({ count: count() }).from(products).where(eq(products.businessAccountId, account.id));
          const faqCount = await db.select({ count: count() }).from(faqs).where(eq(faqs.businessAccountId, account.id));
          return {
            id: account.id,
            name: account.name,
            website: account.website,
            status: account.status,
            createdAt: account.createdAt,
            userCount: accountUsers[0]?.count || 0,
            lastLogin: accountUsers[0]?.maxLastLogin || null,
            users: businessUsers,
            leadCount: leadCount[0]?.count || 0,
            conversationCount: conversationCount[0]?.count || 0,
            productCount: productCount[0]?.count || 0,
            faqCount: faqCount[0]?.count || 0
          };
        });
        return await Promise.all(analyticsPromises);
      }
      async getBusinessAccountOpenAIKey(id) {
        const [account] = await db.select({ openaiApiKey: businessAccounts.openaiApiKey }).from(businessAccounts).where(eq(businessAccounts.id, id));
        return account?.openaiApiKey || null;
      }
      // Conversation methods
      async createConversation(insertConversation) {
        const [conversation] = await db.insert(conversations).values(insertConversation).returning();
        return conversation;
      }
      async getConversation(id, businessAccountId) {
        const [conversation] = await db.select().from(conversations).where(and(eq(conversations.id, id), eq(conversations.businessAccountId, businessAccountId)));
        return conversation || void 0;
      }
      async getAllConversations(businessAccountId, filters, limit, offset) {
        const conditions = [eq(conversations.businessAccountId, businessAccountId)];
        if (filters?.fromDate) {
          conditions.push(gte(conversations.createdAt, new Date(filters.fromDate)));
        }
        if (filters?.toDate) {
          conditions.push(lte(conversations.createdAt, new Date(filters.toDate)));
        }
        if (filters?.search && filters.search.trim()) {
          conditions.push(ilike(conversations.title, `%${filters.search}%`));
        }
        const [{ count: count2 }] = await db.select({ count: sql2`cast(count(*) as integer)` }).from(conversations).where(and(...conditions));
        let query = db.select().from(conversations).where(and(...conditions)).orderBy(desc(conversations.updatedAt));
        if (limit !== void 0) {
          query = query.limit(limit);
        }
        if (offset !== void 0) {
          query = query.offset(offset);
        }
        const conversationsList = await query;
        return {
          conversations: conversationsList,
          total: count2 || 0
        };
      }
      async getConversationsByBusinessAccount(businessAccountId, startDate, endDate) {
        const conditions = [eq(conversations.businessAccountId, businessAccountId)];
        if (startDate) {
          conditions.push(gte(conversations.createdAt, new Date(startDate)));
        }
        if (endDate) {
          conditions.push(lte(conversations.createdAt, new Date(endDate)));
        }
        return await db.select().from(conversations).where(and(...conditions)).orderBy(desc(conversations.createdAt));
      }
      async deleteConversation(id, businessAccountId) {
        await db.delete(conversations).where(and(eq(conversations.id, id), eq(conversations.businessAccountId, businessAccountId)));
      }
      async updateConversationTimestamp(id) {
        await db.update(conversations).set({ updatedAt: /* @__PURE__ */ new Date() }).where(eq(conversations.id, id));
      }
      async updateConversationTitle(id, businessAccountId, title) {
        const [conversation] = await db.update(conversations).set({ title, updatedAt: /* @__PURE__ */ new Date() }).where(and(eq(conversations.id, id), eq(conversations.businessAccountId, businessAccountId))).returning();
        return conversation;
      }
      // Message methods
      async createMessage(insertMessage) {
        const [message] = await db.insert(messages).values(insertMessage).returning();
        return message;
      }
      async getMessagesByConversation(conversationId, businessAccountId) {
        const conversation = await this.getConversation(conversationId, businessAccountId);
        if (!conversation) {
          throw new Error("Conversation not found or access denied");
        }
        return await db.select().from(messages).where(eq(messages.conversationId, conversationId)).orderBy(messages.createdAt);
      }
      async getMessagesByConversationIds(conversationIds) {
        if (conversationIds.length === 0) {
          return [];
        }
        return await db.select().from(messages).where(inArray(messages.conversationId, conversationIds)).orderBy(messages.createdAt);
      }
      async getMessageCountsForConversations(conversationIds) {
        if (conversationIds.length === 0) {
          return {};
        }
        const results = await db.select({
          conversationId: messages.conversationId,
          count: count()
        }).from(messages).where(inArray(messages.conversationId, conversationIds)).groupBy(messages.conversationId);
        const countsMap = {};
        results.forEach((row) => {
          countsMap[row.conversationId] = Number(row.count);
        });
        conversationIds.forEach((id) => {
          if (!(id in countsMap)) {
            countsMap[id] = 0;
          }
        });
        return countsMap;
      }
      async deleteMessage(id, businessAccountId) {
        const [message] = await db.select().from(messages).where(eq(messages.id, id));
        if (!message) {
          throw new Error("Message not found");
        }
        const conversation = await this.getConversation(message.conversationId, businessAccountId);
        if (!conversation) {
          throw new Error("Message not found or access denied");
        }
        await db.delete(messages).where(eq(messages.id, id));
      }
      // Product methods
      async createProduct(insertProduct) {
        const [product] = await db.insert(products).values(insertProduct).returning();
        return product;
      }
      async getProduct(id, businessAccountId) {
        const [product] = await db.select().from(products).where(and(eq(products.id, id), eq(products.businessAccountId, businessAccountId)));
        return product || void 0;
      }
      async getAllProducts(businessAccountId) {
        return await db.select().from(products).where(eq(products.businessAccountId, businessAccountId)).orderBy(desc(products.createdAt));
      }
      async updateProduct(id, businessAccountId, productData) {
        const [product] = await db.update(products).set({ ...productData, updatedAt: /* @__PURE__ */ new Date() }).where(and(eq(products.id, id), eq(products.businessAccountId, businessAccountId))).returning();
        return product;
      }
      async deleteProduct(id, businessAccountId) {
        await db.delete(products).where(and(eq(products.id, id), eq(products.businessAccountId, businessAccountId)));
      }
      // FAQ methods
      async createFaq(insertFaq) {
        const [faq] = await db.insert(faqs).values(insertFaq).returning();
        return faq;
      }
      async getFaq(id, businessAccountId) {
        const [faq] = await db.select().from(faqs).where(and(eq(faqs.id, id), eq(faqs.businessAccountId, businessAccountId)));
        return faq || void 0;
      }
      // Get all PUBLISHED FAQs only (excludes draft_faqs table) - filtered by businessAccountId
      async getAllFaqs(businessAccountId) {
        return await db.select().from(faqs).where(eq(faqs.businessAccountId, businessAccountId)).orderBy(desc(faqs.createdAt));
      }
      async updateFaq(id, businessAccountId, faqData) {
        const [faq] = await db.update(faqs).set({ ...faqData, updatedAt: /* @__PURE__ */ new Date() }).where(and(eq(faqs.id, id), eq(faqs.businessAccountId, businessAccountId))).returning();
        return faq;
      }
      async deleteFaq(id, businessAccountId) {
        await db.delete(faqs).where(and(eq(faqs.id, id), eq(faqs.businessAccountId, businessAccountId)));
      }
      // Lead methods
      async createLead(insertLead) {
        const [lead] = await db.insert(leads).values(insertLead).returning();
        return lead;
      }
      async getLead(id, businessAccountId) {
        const [lead] = await db.select().from(leads).where(and(eq(leads.id, id), eq(leads.businessAccountId, businessAccountId)));
        return lead || void 0;
      }
      async getLeadByConversation(conversationId, businessAccountId) {
        const [lead] = await db.select().from(leads).where(and(eq(leads.conversationId, conversationId), eq(leads.businessAccountId, businessAccountId)));
        return lead || void 0;
      }
      async getAllLeads(businessAccountId) {
        return await db.select().from(leads).where(eq(leads.businessAccountId, businessAccountId)).orderBy(desc(leads.createdAt));
      }
      async getLeadsPaginated(businessAccountId, filters, limit, offset) {
        const conditions = [eq(leads.businessAccountId, businessAccountId)];
        if (filters?.fromDate) {
          conditions.push(gte(leads.createdAt, new Date(filters.fromDate)));
        }
        if (filters?.toDate) {
          conditions.push(lte(leads.createdAt, new Date(filters.toDate)));
        }
        if (filters?.search && filters.search.trim()) {
          const searchTerm = `%${filters.search}%`;
          conditions.push(
            or(
              ilike(leads.name, searchTerm),
              ilike(leads.email, searchTerm),
              ilike(leads.phone, searchTerm),
              ilike(leads.message, searchTerm)
            )
          );
        }
        const [{ count: count2 }] = await db.select({ count: sql2`cast(count(*) as integer)` }).from(leads).where(and(...conditions));
        let query = db.select().from(leads).where(and(...conditions)).orderBy(desc(leads.createdAt));
        if (limit !== void 0) {
          query = query.limit(limit);
        }
        if (offset !== void 0) {
          query = query.offset(offset);
        }
        const leadsList = await query;
        return {
          leads: leadsList,
          total: count2 || 0
        };
      }
      async updateLead(id, businessAccountId, leadData) {
        const [lead] = await db.update(leads).set({ ...leadData, createdAt: void 0, updatedAt: /* @__PURE__ */ new Date() }).where(and(eq(leads.id, id), eq(leads.businessAccountId, businessAccountId))).returning();
        return lead;
      }
      async deleteLead(id, businessAccountId) {
        await db.delete(leads).where(and(eq(leads.id, id), eq(leads.businessAccountId, businessAccountId)));
      }
      // Question Bank methods
      async createQuestionBankEntry(insertEntry) {
        const [entry] = await db.insert(questionBankEntries).values(insertEntry).returning();
        return entry;
      }
      async getQuestionBankEntry(id, businessAccountId) {
        const [entry] = await db.select().from(questionBankEntries).where(and(eq(questionBankEntries.id, id), eq(questionBankEntries.businessAccountId, businessAccountId)));
        return entry || void 0;
      }
      async getAllQuestionBankEntries(businessAccountId, filters, limit, offset) {
        const conditions = [eq(questionBankEntries.businessAccountId, businessAccountId)];
        if (filters?.status) {
          conditions.push(eq(questionBankEntries.status, filters.status));
        }
        if (filters?.category) {
          conditions.push(eq(questionBankEntries.category, filters.category));
        }
        if (filters?.search) {
          conditions.push(
            or(
              sql2`${questionBankEntries.question} ILIKE ${`%${filters.search}%`}`,
              sql2`${questionBankEntries.aiResponse} ILIKE ${`%${filters.search}%`}`
            )
          );
        }
        const [{ count: count2 }] = await db.select({ count: sql2`cast(count(*) as integer)` }).from(questionBankEntries).where(and(...conditions));
        let query = db.select().from(questionBankEntries).where(and(...conditions)).orderBy(desc(questionBankEntries.createdAt));
        if (limit !== void 0) {
          query = query.limit(limit);
        }
        if (offset !== void 0) {
          query = query.offset(offset);
        }
        const entries = await query;
        return {
          entries,
          total: count2 || 0
        };
      }
      async updateQuestionBankEntry(id, businessAccountId, updates) {
        const [entry] = await db.update(questionBankEntries).set({ ...updates, updatedAt: sql2`NOW()` }).where(and(eq(questionBankEntries.id, id), eq(questionBankEntries.businessAccountId, businessAccountId))).returning();
        return entry;
      }
      async deleteQuestionBankEntry(id, businessAccountId) {
        await db.delete(questionBankEntries).where(and(eq(questionBankEntries.id, id), eq(questionBankEntries.businessAccountId, businessAccountId)));
      }
      async getQuestionBankStats(businessAccountId) {
        const entries = await db.select().from(questionBankEntries).where(eq(questionBankEntries.businessAccountId, businessAccountId));
        const stats = {
          total: entries.length,
          new: entries.filter((e) => e.status === "new").length,
          reviewing: entries.filter((e) => e.status === "reviewing").length,
          resolved: entries.filter((e) => e.status === "resolved").length,
          byCategory: {}
        };
        entries.forEach((entry) => {
          if (entry.category) {
            stats.byCategory[entry.category] = (stats.byCategory[entry.category] || 0) + 1;
          }
        });
        return stats;
      }
      // Widget Settings methods
      async getWidgetSettings(businessAccountId) {
        const [settings] = await db.select().from(widgetSettings).where(eq(widgetSettings.businessAccountId, businessAccountId));
        return settings || void 0;
      }
      async upsertWidgetSettings(businessAccountId, settingsData) {
        const existing = await this.getWidgetSettings(businessAccountId);
        if (existing) {
          const [updated] = await db.update(widgetSettings).set({ ...settingsData, updatedAt: /* @__PURE__ */ new Date() }).where(eq(widgetSettings.businessAccountId, businessAccountId)).returning();
          return updated;
        } else {
          const [created] = await db.insert(widgetSettings).values({
            businessAccountId,
            chatColor: settingsData.chatColor || "#9333ea",
            welcomeMessageType: settingsData.welcomeMessageType || "custom",
            welcomeMessage: settingsData.welcomeMessage || "Hi! How can I help you today?",
            currency: settingsData.currency || "INR",
            ...settingsData
            // Spread all other fields including leadTrainingConfig
          }).returning();
          return created;
        }
      }
      // Shopify Integration methods
      async updateShopifyCredentials(businessAccountId, shopifyStoreUrl, shopifyAccessToken) {
        return await this.upsertWidgetSettings(businessAccountId, {
          shopifyStoreUrl,
          shopifyAccessToken
        });
      }
      async getShopifyCredentials(businessAccountId) {
        const settings = await this.getWidgetSettings(businessAccountId);
        return {
          storeUrl: settings?.shopifyStoreUrl || null,
          accessToken: settings?.shopifyAccessToken || null
        };
      }
      // Password Reset Token methods
      async createPasswordResetToken(token) {
        const [created] = await db.insert(passwordResetTokens).values(token).returning();
        return created;
      }
      async getPasswordResetToken(token) {
        const [result] = await db.select().from(passwordResetTokens).where(eq(passwordResetTokens.token, token));
        return result;
      }
      async markPasswordResetTokenAsUsed(token) {
        await db.update(passwordResetTokens).set({ usedAt: /* @__PURE__ */ new Date() }).where(eq(passwordResetTokens.token, token));
      }
      async deleteExpiredPasswordResetTokens() {
        await db.delete(passwordResetTokens).where(sql2`${passwordResetTokens.expiresAt} < NOW()`);
      }
      // Website Analysis methods
      async getWebsiteAnalysis(businessAccountId) {
        const [analysis] = await db.select().from(websiteAnalysis).where(eq(websiteAnalysis.businessAccountId, businessAccountId));
        return analysis || void 0;
      }
      async upsertWebsiteAnalysis(businessAccountId, analysisData) {
        const existing = await this.getWebsiteAnalysis(businessAccountId);
        if (existing) {
          const [updated] = await db.update(websiteAnalysis).set({ ...analysisData, updatedAt: /* @__PURE__ */ new Date() }).where(eq(websiteAnalysis.businessAccountId, businessAccountId)).returning();
          return updated;
        } else {
          const [created] = await db.insert(websiteAnalysis).values({
            businessAccountId,
            websiteUrl: analysisData.websiteUrl || "",
            status: analysisData.status || "pending",
            ...analysisData
          }).returning();
          return created;
        }
      }
      async updateWebsiteAnalysisStatus(businessAccountId, status, errorMessage) {
        await db.update(websiteAnalysis).set({
          status,
          errorMessage: errorMessage || null,
          lastAnalyzedAt: status === "completed" ? /* @__PURE__ */ new Date() : null,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(websiteAnalysis.businessAccountId, businessAccountId));
      }
      async deleteWebsiteAnalysis(businessAccountId) {
        await db.delete(websiteAnalysis).where(eq(websiteAnalysis.businessAccountId, businessAccountId));
      }
      // Analyzed Pages methods
      async createAnalyzedPage(analyzedPage) {
        const [created] = await db.insert(analyzedPages).values(analyzedPage).returning();
        return created;
      }
      async getAnalyzedPages(businessAccountId) {
        const pages = await db.select().from(analyzedPages).where(eq(analyzedPages.businessAccountId, businessAccountId)).orderBy(desc(analyzedPages.analyzedAt));
        return pages;
      }
      async deleteAnalyzedPage(id, businessAccountId) {
        await db.delete(analyzedPages).where(
          and(
            eq(analyzedPages.id, id),
            eq(analyzedPages.businessAccountId, businessAccountId)
          )
        );
      }
      async deleteAnalyzedPages(businessAccountId) {
        await db.delete(analyzedPages).where(eq(analyzedPages.businessAccountId, businessAccountId));
      }
      // Training Documents methods
      async createTrainingDocument(document) {
        const [created] = await db.insert(trainingDocuments).values(document).returning();
        return created;
      }
      async getTrainingDocument(id, businessAccountId) {
        const [document] = await db.select().from(trainingDocuments).where(
          and(
            eq(trainingDocuments.id, id),
            eq(trainingDocuments.businessAccountId, businessAccountId)
          )
        );
        return document || void 0;
      }
      async getTrainingDocuments(businessAccountId) {
        const documents = await db.select().from(trainingDocuments).where(eq(trainingDocuments.businessAccountId, businessAccountId)).orderBy(desc(trainingDocuments.createdAt));
        return documents;
      }
      async updateTrainingDocumentStatus(id, status, errorMessage) {
        await db.update(trainingDocuments).set({
          uploadStatus: status,
          errorMessage: errorMessage || null,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(trainingDocuments.id, id));
      }
      async updateTrainingDocumentContent(id, extractedText, summary, keyPoints) {
        await db.update(trainingDocuments).set({
          extractedText,
          summary,
          keyPoints,
          uploadStatus: "completed",
          processedAt: /* @__PURE__ */ new Date(),
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(trainingDocuments.id, id));
      }
      async deleteTrainingDocument(id, businessAccountId) {
        await db.delete(trainingDocuments).where(
          and(
            eq(trainingDocuments.id, id),
            eq(trainingDocuments.businessAccountId, businessAccountId)
          )
        );
      }
      // Category methods
      async createCategory(category) {
        const [created] = await db.insert(categories).values(category).returning();
        return created;
      }
      async getCategory(id, businessAccountId) {
        const [category] = await db.select().from(categories).where(
          and(
            eq(categories.id, id),
            eq(categories.businessAccountId, businessAccountId)
          )
        );
        return category || void 0;
      }
      async getAllCategories(businessAccountId) {
        return await db.select().from(categories).where(eq(categories.businessAccountId, businessAccountId)).orderBy(categories.name);
      }
      async updateCategory(id, businessAccountId, category) {
        const [updated] = await db.update(categories).set({ ...category, updatedAt: /* @__PURE__ */ new Date() }).where(
          and(
            eq(categories.id, id),
            eq(categories.businessAccountId, businessAccountId)
          )
        ).returning();
        return updated;
      }
      async deleteCategory(id, businessAccountId) {
        await db.delete(categories).where(
          and(
            eq(categories.id, id),
            eq(categories.businessAccountId, businessAccountId)
          )
        );
      }
      // Tag methods
      async createTag(tag) {
        const [created] = await db.insert(tags).values(tag).returning();
        return created;
      }
      async getTag(id, businessAccountId) {
        const [tag] = await db.select().from(tags).where(
          and(
            eq(tags.id, id),
            eq(tags.businessAccountId, businessAccountId)
          )
        );
        return tag || void 0;
      }
      async getAllTags(businessAccountId) {
        return await db.select().from(tags).where(eq(tags.businessAccountId, businessAccountId)).orderBy(tags.name);
      }
      async updateTag(id, businessAccountId, tag) {
        const [updated] = await db.update(tags).set({ ...tag, updatedAt: /* @__PURE__ */ new Date() }).where(
          and(
            eq(tags.id, id),
            eq(tags.businessAccountId, businessAccountId)
          )
        ).returning();
        return updated;
      }
      async deleteTag(id, businessAccountId) {
        await db.delete(tags).where(
          and(
            eq(tags.id, id),
            eq(tags.businessAccountId, businessAccountId)
          )
        );
      }
      // Product-Category assignment methods
      async assignProductToCategory(productId, categoryId) {
        const [assignment] = await db.insert(productCategories).values({ productId, categoryId }).returning();
        return assignment;
      }
      async getProductCategories(productId) {
        const result = await db.select({
          id: categories.id,
          businessAccountId: categories.businessAccountId,
          name: categories.name,
          description: categories.description,
          parentCategoryId: categories.parentCategoryId,
          createdAt: categories.createdAt,
          updatedAt: categories.updatedAt
        }).from(productCategories).innerJoin(categories, eq(productCategories.categoryId, categories.id)).where(eq(productCategories.productId, productId));
        return result;
      }
      async getCategoryProducts(categoryId, businessAccountId) {
        const result = await db.select({
          id: products.id,
          businessAccountId: products.businessAccountId,
          name: products.name,
          description: products.description,
          price: products.price,
          imageUrl: products.imageUrl,
          source: products.source,
          shopifyProductId: products.shopifyProductId,
          shopifyLastSyncedAt: products.shopifyLastSyncedAt,
          isEditable: products.isEditable,
          createdAt: products.createdAt,
          updatedAt: products.updatedAt
        }).from(productCategories).innerJoin(products, eq(productCategories.productId, products.id)).where(
          and(
            eq(productCategories.categoryId, categoryId),
            eq(products.businessAccountId, businessAccountId)
          )
        );
        return result;
      }
      async removeProductFromCategory(productId, categoryId) {
        await db.delete(productCategories).where(
          and(
            eq(productCategories.productId, productId),
            eq(productCategories.categoryId, categoryId)
          )
        );
      }
      // Product-Tag assignment methods
      async assignProductToTag(productId, tagId) {
        const [assignment] = await db.insert(productTags).values({ productId, tagId }).returning();
        return assignment;
      }
      async getProductTags(productId) {
        const result = await db.select({
          id: tags.id,
          businessAccountId: tags.businessAccountId,
          name: tags.name,
          color: tags.color,
          createdAt: tags.createdAt,
          updatedAt: tags.updatedAt
        }).from(productTags).innerJoin(tags, eq(productTags.tagId, tags.id)).where(eq(productTags.productId, productId));
        return result;
      }
      async getTagProducts(tagId, businessAccountId) {
        const result = await db.select({
          id: products.id,
          businessAccountId: products.businessAccountId,
          name: products.name,
          description: products.description,
          price: products.price,
          imageUrl: products.imageUrl,
          source: products.source,
          shopifyProductId: products.shopifyProductId,
          shopifyLastSyncedAt: products.shopifyLastSyncedAt,
          isEditable: products.isEditable,
          createdAt: products.createdAt,
          updatedAt: products.updatedAt
        }).from(productTags).innerJoin(products, eq(productTags.productId, products.id)).where(
          and(
            eq(productTags.tagId, tagId),
            eq(products.businessAccountId, businessAccountId)
          )
        );
        return result;
      }
      async removeProductFromTag(productId, tagId) {
        await db.delete(productTags).where(
          and(
            eq(productTags.productId, productId),
            eq(productTags.tagId, tagId)
          )
        );
      }
      // Product Relationship methods
      async createProductRelationship(relationship) {
        const [created] = await db.insert(productRelationships).values(relationship).returning();
        return created;
      }
      async getProductRelationship(id, businessAccountId) {
        const [relationship] = await db.select().from(productRelationships).where(
          and(
            eq(productRelationships.id, id),
            eq(productRelationships.businessAccountId, businessAccountId)
          )
        );
        return relationship || void 0;
      }
      async getProductRelationships(productId, businessAccountId, relationshipType) {
        const conditions = [
          eq(productRelationships.sourceProductId, productId),
          eq(productRelationships.businessAccountId, businessAccountId)
        ];
        if (relationshipType) {
          conditions.push(eq(productRelationships.relationshipType, relationshipType));
        }
        return await db.select().from(productRelationships).where(and(...conditions)).orderBy(desc(productRelationships.weight));
      }
      async updateProductRelationship(id, businessAccountId, relationship) {
        const [updated] = await db.update(productRelationships).set({ ...relationship, updatedAt: /* @__PURE__ */ new Date() }).where(
          and(
            eq(productRelationships.id, id),
            eq(productRelationships.businessAccountId, businessAccountId)
          )
        ).returning();
        return updated;
      }
      async deleteProductRelationship(id, businessAccountId) {
        await db.delete(productRelationships).where(
          and(
            eq(productRelationships.id, id),
            eq(productRelationships.businessAccountId, businessAccountId)
          )
        );
      }
      // Get related products with details
      async getRelatedProducts(productId, businessAccountId) {
        const relationships = await this.getProductRelationships(productId, businessAccountId);
        const crossSellIds = [];
        const similarIds = [];
        const complementIds = [];
        const bundleIds = [];
        for (const rel of relationships) {
          switch (rel.relationshipType) {
            case "cross_sell":
              crossSellIds.push(rel.targetProductId);
              break;
            case "similar":
              similarIds.push(rel.targetProductId);
              break;
            case "complement":
              complementIds.push(rel.targetProductId);
              break;
            case "bundle":
              bundleIds.push(rel.targetProductId);
              break;
          }
        }
        const [crossSell, similar, complement, bundle] = await Promise.all([
          crossSellIds.length > 0 ? db.select().from(products).where(
            and(
              inArray(products.id, crossSellIds),
              eq(products.businessAccountId, businessAccountId)
            )
          ) : [],
          similarIds.length > 0 ? db.select().from(products).where(
            and(
              inArray(products.id, similarIds),
              eq(products.businessAccountId, businessAccountId)
            )
          ) : [],
          complementIds.length > 0 ? db.select().from(products).where(
            and(
              inArray(products.id, complementIds),
              eq(products.businessAccountId, businessAccountId)
            )
          ) : [],
          bundleIds.length > 0 ? db.select().from(products).where(
            and(
              inArray(products.id, bundleIds),
              eq(products.businessAccountId, businessAccountId)
            )
          ) : []
        ]);
        return {
          crossSell,
          similar,
          complement,
          bundle
        };
      }
      // Shopify Auto-Sync methods
      async getAccountsNeedingShopifySync() {
        const now = /* @__PURE__ */ new Date();
        const accounts = await db.select({
          id: businessAccounts.id,
          name: businessAccounts.name,
          shopifySyncFrequency: businessAccounts.shopifySyncFrequency,
          shopifyLastSyncedAt: businessAccounts.shopifyLastSyncedAt,
          shopifyAutoSyncEnabled: businessAccounts.shopifyAutoSyncEnabled,
          shopifySyncStatus: businessAccounts.shopifySyncStatus
        }).from(businessAccounts).where(
          and(
            eq(businessAccounts.shopifyAutoSyncEnabled, "true"),
            or(
              eq(businessAccounts.shopifySyncStatus, "idle"),
              eq(businessAccounts.shopifySyncStatus, "completed"),
              eq(businessAccounts.shopifySyncStatus, "failed")
            )
          )
        );
        const accountsNeedingSync = accounts.filter((account) => {
          if (!account.shopifyLastSyncedAt) {
            return true;
          }
          const frequencyHours = parseInt(account.shopifySyncFrequency || "24", 10);
          const lastSyncTime = new Date(account.shopifyLastSyncedAt).getTime();
          const hoursSinceLastSync = (now.getTime() - lastSyncTime) / (1e3 * 60 * 60);
          return hoursSinceLastSync >= frequencyHours;
        });
        return accountsNeedingSync.map((a) => ({
          id: a.id,
          name: a.name,
          shopifySyncFrequency: a.shopifySyncFrequency
        }));
      }
      async updateShopifySyncStatus(businessAccountId, status) {
        await db.update(businessAccounts).set({ shopifySyncStatus: status }).where(eq(businessAccounts.id, businessAccountId));
      }
      async updateShopifyLastSyncedAt(businessAccountId) {
        await db.update(businessAccounts).set({ shopifyLastSyncedAt: /* @__PURE__ */ new Date() }).where(eq(businessAccounts.id, businessAccountId));
      }
      async updateShopifyAutoSync(businessAccountId, enabled, frequency) {
        await db.update(businessAccounts).set({
          shopifyAutoSyncEnabled: enabled ? "true" : "false",
          shopifySyncFrequency: frequency.toString()
        }).where(eq(businessAccounts.id, businessAccountId));
      }
      async getShopifyAutoSyncSettings(businessAccountId) {
        const [account] = await db.select({
          shopifyAutoSyncEnabled: businessAccounts.shopifyAutoSyncEnabled,
          shopifySyncFrequency: businessAccounts.shopifySyncFrequency,
          shopifyLastSyncedAt: businessAccounts.shopifyLastSyncedAt,
          shopifySyncStatus: businessAccounts.shopifySyncStatus
        }).from(businessAccounts).where(eq(businessAccounts.id, businessAccountId));
        if (!account) {
          return {
            enabled: false,
            frequency: 24,
            lastSyncedAt: null,
            syncStatus: "idle"
          };
        }
        return {
          enabled: account.shopifyAutoSyncEnabled === "true",
          frequency: parseInt(account.shopifySyncFrequency || "24", 10),
          lastSyncedAt: account.shopifyLastSyncedAt,
          syncStatus: account.shopifySyncStatus
        };
      }
      // Appointment System methods
      async createScheduleTemplate(template) {
        const [created] = await db.insert(scheduleTemplates).values(template).returning();
        return created;
      }
      async getScheduleTemplates(businessAccountId) {
        return await db.select().from(scheduleTemplates).where(eq(scheduleTemplates.businessAccountId, businessAccountId));
      }
      async updateScheduleTemplate(id, businessAccountId, template) {
        const [updated] = await db.update(scheduleTemplates).set({ ...template, updatedAt: /* @__PURE__ */ new Date() }).where(and(eq(scheduleTemplates.id, id), eq(scheduleTemplates.businessAccountId, businessAccountId))).returning();
        return updated;
      }
      async deleteScheduleTemplate(id, businessAccountId) {
        await db.delete(scheduleTemplates).where(and(eq(scheduleTemplates.id, id), eq(scheduleTemplates.businessAccountId, businessAccountId)));
      }
      async createSlotOverride(override) {
        const [created] = await db.insert(slotOverrides).values(override).returning();
        return created;
      }
      async getSlotOverridesForRange(businessAccountId, startDate, endDate) {
        return await db.select().from(slotOverrides).where(
          and(
            eq(slotOverrides.businessAccountId, businessAccountId),
            gte(slotOverrides.slotDate, startDate),
            lte(slotOverrides.slotDate, endDate)
          )
        );
      }
      async updateSlotOverride(id, businessAccountId, override) {
        const [updated] = await db.update(slotOverrides).set({ ...override, updatedAt: /* @__PURE__ */ new Date() }).where(and(eq(slotOverrides.id, id), eq(slotOverrides.businessAccountId, businessAccountId))).returning();
        return updated;
      }
      async deleteSlotOverride(id, businessAccountId) {
        await db.delete(slotOverrides).where(and(eq(slotOverrides.id, id), eq(slotOverrides.businessAccountId, businessAccountId)));
      }
      async createAppointment(appointment) {
        const [created] = await db.insert(appointments).values(appointment).returning();
        return created;
      }
      async getAppointmentsForRange(businessAccountId, startDate, endDate) {
        return await db.select().from(appointments).where(
          and(
            eq(appointments.businessAccountId, businessAccountId),
            gte(appointments.appointmentDate, startDate),
            lte(appointments.appointmentDate, endDate)
          )
        );
      }
      async getAppointmentsByStatus(businessAccountId, status) {
        return await db.select().from(appointments).where(and(eq(appointments.businessAccountId, businessAccountId), eq(appointments.status, status)));
      }
      async updateAppointmentStatus(id, businessAccountId, status, cancellationReason) {
        const updateData = {
          status,
          updatedAt: /* @__PURE__ */ new Date()
        };
        if (cancellationReason) {
          updateData.cancellationReason = cancellationReason;
        }
        const [updated] = await db.update(appointments).set(updateData).where(and(eq(appointments.id, id), eq(appointments.businessAccountId, businessAccountId))).returning();
        return updated;
      }
      async getAllAppointments(businessAccountId) {
        return await db.select().from(appointments).where(eq(appointments.businessAccountId, businessAccountId)).orderBy(desc(appointments.appointmentDate));
      }
      // Demo Page methods
      async createDemoPage(demoPage) {
        const [created] = await db.insert(demoPages).values(demoPage).returning();
        return created;
      }
      async getDemoPage(id) {
        const [page] = await db.select().from(demoPages).where(eq(demoPages.id, id));
        return page || void 0;
      }
      async getDemoPageByToken(token) {
        const [page] = await db.select().from(demoPages).where(eq(demoPages.token, token));
        return page || void 0;
      }
      async getAllDemoPages() {
        return await db.select().from(demoPages).orderBy(desc(demoPages.createdAt));
      }
      async updateDemoPage(id, updates) {
        const [updated] = await db.update(demoPages).set({ ...updates, updatedAt: /* @__PURE__ */ new Date() }).where(eq(demoPages.id, id)).returning();
        return updated;
      }
      async updateDemoPageLastViewed(token) {
        await db.update(demoPages).set({ lastViewedAt: /* @__PURE__ */ new Date() }).where(eq(demoPages.token, token));
      }
      async regenerateDemoPageToken(id, newToken) {
        const [updated] = await db.update(demoPages).set({ token: newToken, updatedAt: /* @__PURE__ */ new Date() }).where(eq(demoPages.id, id)).returning();
        return updated;
      }
      async deleteDemoPage(id) {
        await db.delete(demoPages).where(eq(demoPages.id, id));
      }
      // Public Chat Link methods
      async getOrCreatePublicChatLink(businessAccountId) {
        const [existing] = await db.select().from(publicChatLinks).where(eq(publicChatLinks.businessAccountId, businessAccountId));
        if (existing) {
          return existing;
        }
        const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        const [created] = await db.insert(publicChatLinks).values({
          businessAccountId,
          token,
          isActive: "true"
        }).returning();
        return created;
      }
      async getPublicChatLinkByToken(token) {
        const [link] = await db.select().from(publicChatLinks).where(eq(publicChatLinks.token, token));
        return link;
      }
      async togglePublicChatLinkStatus(businessAccountId) {
        const [current] = await db.select().from(publicChatLinks).where(eq(publicChatLinks.businessAccountId, businessAccountId));
        if (!current) {
          throw new Error("Public chat link not found");
        }
        const newStatus = current.isActive === "true" ? "false" : "true";
        const [updated] = await db.update(publicChatLinks).set({
          isActive: newStatus,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(publicChatLinks.businessAccountId, businessAccountId)).returning();
        return updated;
      }
      async regeneratePublicChatLinkToken(businessAccountId, newToken) {
        const [updated] = await db.update(publicChatLinks).set({
          token: newToken,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(publicChatLinks.businessAccountId, businessAccountId)).returning();
        return updated;
      }
      async updatePublicChatLinkAccess(token) {
        await db.update(publicChatLinks).set({
          lastAccessedAt: /* @__PURE__ */ new Date(),
          accessCount: sql2`${publicChatLinks.accessCount} + 1`
        }).where(eq(publicChatLinks.token, token));
      }
      async updatePublicChatLinkPassword(businessAccountId, password) {
        const [updated] = await db.update(publicChatLinks).set({
          password,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(publicChatLinks.businessAccountId, businessAccountId)).returning();
        if (!updated) {
          throw new Error("Public chat link not found");
        }
        return updated;
      }
      // Support Ticket methods
      async createSupportTicket(insertTicket) {
        const [maxTicket] = await db.select({ maxNumber: sql2`COALESCE(MAX(${supportTickets.ticketNumber}), 0)` }).from(supportTickets).where(eq(supportTickets.businessAccountId, insertTicket.businessAccountId));
        const ticketNumber = ((maxTicket?.maxNumber || 0) + 1).toString();
        const [ticket] = await db.insert(supportTickets).values({ ...insertTicket, ticketNumber }).returning();
        return ticket;
      }
      async getSupportTicket(id, businessAccountId) {
        const [ticket] = await db.select().from(supportTickets).where(and(
          eq(supportTickets.id, id),
          eq(supportTickets.businessAccountId, businessAccountId)
        ));
        return ticket;
      }
      async getAllSupportTickets(businessAccountId, filters) {
        const conditions = [eq(supportTickets.businessAccountId, businessAccountId)];
        if (filters?.status) {
          conditions.push(eq(supportTickets.status, filters.status));
        }
        if (filters?.priority) {
          conditions.push(eq(supportTickets.priority, filters.priority));
        }
        if (filters?.category) {
          conditions.push(eq(supportTickets.category, filters.category));
        }
        const tickets = await db.select().from(supportTickets).where(and(...conditions)).orderBy(desc(supportTickets.createdAt));
        return tickets;
      }
      async updateSupportTicket(id, businessAccountId, updates) {
        const [updated] = await db.update(supportTickets).set({
          ...updates,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(and(
          eq(supportTickets.id, id),
          eq(supportTickets.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async updateTicketStatus(id, businessAccountId, status) {
        const [updated] = await db.update(supportTickets).set({
          status,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(and(
          eq(supportTickets.id, id),
          eq(supportTickets.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async updateTicketPriority(id, businessAccountId, priority) {
        const [updated] = await db.update(supportTickets).set({
          priority,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(and(
          eq(supportTickets.id, id),
          eq(supportTickets.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async updateTicketAIAnalysis(id, aiAnalysis, aiPriority, aiCategory, sentimentScore, emotionalState, churnRisk) {
        const updates = {
          aiAnalysis,
          updatedAt: /* @__PURE__ */ new Date()
        };
        if (aiPriority) updates.aiPriority = aiPriority;
        if (aiCategory) updates.aiCategory = aiCategory;
        if (sentimentScore !== void 0) updates.sentimentScore = sentimentScore.toString();
        if (emotionalState) updates.emotionalState = emotionalState;
        if (churnRisk) updates.churnRisk = churnRisk;
        const [updated] = await db.update(supportTickets).set(updates).where(eq(supportTickets.id, id)).returning();
        return updated;
      }
      async updateTicketAutoResolution(id, proposedSolution, confidence) {
        const [updated] = await db.update(supportTickets).set({
          aiDraftedResponse: proposedSolution,
          autoResolutionSummary: `AI auto-resolved with ${Math.round(confidence * 100)}% confidence`,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(supportTickets.id, id)).returning();
        return updated;
      }
      async resolveTicket(id, businessAccountId, isAutoResolved = false, resolutionSummary) {
        const updates = {
          status: "resolved",
          resolvedAt: /* @__PURE__ */ new Date(),
          updatedAt: /* @__PURE__ */ new Date()
        };
        if (isAutoResolved) {
          updates.autoResolved = "true";
          updates.autoResolvedAt = /* @__PURE__ */ new Date();
          if (resolutionSummary) {
            updates.autoResolutionSummary = resolutionSummary;
          }
        }
        const [updated] = await db.update(supportTickets).set(updates).where(and(
          eq(supportTickets.id, id),
          eq(supportTickets.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async closeTicket(id, businessAccountId) {
        const [updated] = await db.update(supportTickets).set({
          status: "closed",
          closedAt: /* @__PURE__ */ new Date(),
          updatedAt: /* @__PURE__ */ new Date()
        }).where(and(
          eq(supportTickets.id, id),
          eq(supportTickets.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async reopenTicket(id, businessAccountId) {
        const [updated] = await db.update(supportTickets).set({
          status: "open",
          resolvedAt: null,
          closedAt: null,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(and(
          eq(supportTickets.id, id),
          eq(supportTickets.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async updateTicketRating(id, rating, feedback) {
        const updates = {
          customerRating: rating.toString(),
          updatedAt: /* @__PURE__ */ new Date()
        };
        if (feedback) {
          updates.customerFeedback = feedback;
        }
        const [updated] = await db.update(supportTickets).set(updates).where(eq(supportTickets.id, id)).returning();
        return updated;
      }
      async getTicketStats(businessAccountId) {
        const tickets = await db.select().from(supportTickets).where(eq(supportTickets.businessAccountId, businessAccountId));
        const stats = {
          total: tickets.length,
          open: tickets.filter((t) => t.status === "open").length,
          inProgress: tickets.filter((t) => t.status === "in_progress").length,
          resolved: tickets.filter((t) => t.status === "resolved").length,
          closed: tickets.filter((t) => t.status === "closed").length,
          autoResolved: tickets.filter((t) => t.autoResolved === "true").length,
          avgResolutionTime: 0
        };
        const resolvedTickets = tickets.filter((t) => t.resolvedAt);
        if (resolvedTickets.length > 0) {
          const totalTime = resolvedTickets.reduce((sum, ticket) => {
            const created = new Date(ticket.createdAt).getTime();
            const resolved = new Date(ticket.resolvedAt).getTime();
            return sum + (resolved - created);
          }, 0);
          stats.avgResolutionTime = Math.round(totalTime / resolvedTickets.length / (1e3 * 60 * 60));
        }
        return stats;
      }
      // Ticket Message methods
      async createTicketMessage(insertMessage) {
        const [message] = await db.insert(ticketMessages).values(insertMessage).returning();
        await db.update(supportTickets).set({ updatedAt: /* @__PURE__ */ new Date() }).where(eq(supportTickets.id, insertMessage.ticketId));
        return message;
      }
      async getTicketMessages(ticketId, businessAccountId) {
        const ticket = await this.getSupportTicket(ticketId, businessAccountId);
        if (!ticket) {
          return [];
        }
        const messages2 = await db.select().from(ticketMessages).where(eq(ticketMessages.ticketId, ticketId)).orderBy(ticketMessages.createdAt);
        return messages2;
      }
      async updateTicketMessage(id, businessAccountId, updates) {
        const [updated] = await db.update(ticketMessages).set(updates).where(eq(ticketMessages.id, id)).returning();
        return updated;
      }
      // Ticket Attachment methods
      async createTicketAttachment(insertAttachment) {
        const [attachment] = await db.insert(ticketAttachments).values(insertAttachment).returning();
        return attachment;
      }
      async getTicketAttachments(ticketId, businessAccountId) {
        const ticket = await this.getSupportTicket(ticketId, businessAccountId);
        if (!ticket) {
          return [];
        }
        const attachments = await db.select().from(ticketAttachments).where(eq(ticketAttachments.ticketId, ticketId)).orderBy(ticketAttachments.createdAt);
        return attachments;
      }
      async deleteTicketAttachment(id, businessAccountId) {
        const [attachment] = await db.select().from(ticketAttachments).where(eq(ticketAttachments.id, id));
        if (attachment) {
          const ticket = await this.getSupportTicket(attachment.ticketId, businessAccountId);
          if (ticket) {
            await db.delete(ticketAttachments).where(eq(ticketAttachments.id, id));
          }
        }
      }
      // Canned Response methods
      async createCannedResponse(insertResponse) {
        const [response] = await db.insert(cannedResponses).values(insertResponse).returning();
        return response;
      }
      async getCannedResponse(id, businessAccountId) {
        const [response] = await db.select().from(cannedResponses).where(and(
          eq(cannedResponses.id, id),
          eq(cannedResponses.businessAccountId, businessAccountId)
        ));
        return response;
      }
      async getAllCannedResponses(businessAccountId) {
        const responses = await db.select().from(cannedResponses).where(eq(cannedResponses.businessAccountId, businessAccountId)).orderBy(desc(cannedResponses.useCount), cannedResponses.title);
        return responses;
      }
      async updateCannedResponse(id, businessAccountId, updates) {
        const [updated] = await db.update(cannedResponses).set({
          ...updates,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(and(
          eq(cannedResponses.id, id),
          eq(cannedResponses.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async deleteCannedResponse(id, businessAccountId) {
        await db.delete(cannedResponses).where(and(
          eq(cannedResponses.id, id),
          eq(cannedResponses.businessAccountId, businessAccountId)
        ));
      }
      async incrementCannedResponseUsage(id) {
        await db.update(cannedResponses).set({
          useCount: sql2`${cannedResponses.useCount} + 1`,
          lastUsedAt: /* @__PURE__ */ new Date(),
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(cannedResponses.id, id));
      }
      // Ticket Insight methods
      async createTicketInsight(insertInsight) {
        const [insight] = await db.insert(ticketInsights).values(insertInsight).returning();
        return insight;
      }
      async getTicketInsight(id, businessAccountId) {
        const [insight] = await db.select().from(ticketInsights).where(and(
          eq(ticketInsights.id, id),
          eq(ticketInsights.businessAccountId, businessAccountId)
        ));
        return insight;
      }
      async getAllTicketInsights(businessAccountId, filters) {
        const conditions = [eq(ticketInsights.businessAccountId, businessAccountId)];
        if (filters?.status) {
          conditions.push(eq(ticketInsights.status, filters.status));
        }
        if (filters?.insightType) {
          conditions.push(eq(ticketInsights.insightType, filters.insightType));
        }
        const insights = await db.select().from(ticketInsights).where(and(...conditions)).orderBy(desc(ticketInsights.createdAt));
        return insights;
      }
      async updateTicketInsight(id, businessAccountId, updates) {
        const [updated] = await db.update(ticketInsights).set({
          ...updates,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(and(
          eq(ticketInsights.id, id),
          eq(ticketInsights.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async markInsightAsReviewed(id, businessAccountId, reviewedBy, status) {
        const [updated] = await db.update(ticketInsights).set({
          status,
          reviewedBy,
          reviewedAt: /* @__PURE__ */ new Date(),
          updatedAt: /* @__PURE__ */ new Date()
        }).where(and(
          eq(ticketInsights.id, id),
          eq(ticketInsights.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async deleteTicketInsight(id, businessAccountId) {
        await db.delete(ticketInsights).where(and(
          eq(ticketInsights.id, id),
          eq(ticketInsights.businessAccountId, businessAccountId)
        ));
      }
      // Conversation Journey methods
      async createJourney(journey) {
        const [newJourney] = await db.insert(conversationJourneys).values(journey).returning();
        return newJourney;
      }
      async getJourney(id, businessAccountId) {
        const [journey] = await db.select().from(conversationJourneys).where(and(
          eq(conversationJourneys.id, id),
          eq(conversationJourneys.businessAccountId, businessAccountId)
        )).limit(1);
        return journey;
      }
      async getAllJourneys(businessAccountId) {
        return await db.select().from(conversationJourneys).where(eq(conversationJourneys.businessAccountId, businessAccountId)).orderBy(desc(conversationJourneys.createdAt));
      }
      async updateJourney(id, businessAccountId, updates) {
        const [updated] = await db.update(conversationJourneys).set({ ...updates, updatedAt: /* @__PURE__ */ new Date() }).where(and(
          eq(conversationJourneys.id, id),
          eq(conversationJourneys.businessAccountId, businessAccountId)
        )).returning();
        return updated;
      }
      async deleteJourney(id, businessAccountId) {
        await db.delete(conversationJourneys).where(and(
          eq(conversationJourneys.id, id),
          eq(conversationJourneys.businessAccountId, businessAccountId)
        ));
      }
      // Journey Step methods
      async createJourneyStep(step) {
        const [newStep] = await db.insert(journeySteps).values(step).returning();
        return newStep;
      }
      async getJourneySteps(journeyId) {
        return await db.select().from(journeySteps).where(eq(journeySteps.journeyId, journeyId)).orderBy(journeySteps.stepOrder);
      }
      async updateJourneyStep(id, journeyId, updates) {
        const [updated] = await db.update(journeySteps).set({ ...updates, updatedAt: /* @__PURE__ */ new Date() }).where(and(
          eq(journeySteps.id, id),
          eq(journeySteps.journeyId, journeyId)
        )).returning();
        return updated;
      }
      async deleteJourneyStep(id, journeyId) {
        await db.delete(journeySteps).where(and(
          eq(journeySteps.id, id),
          eq(journeySteps.journeyId, journeyId)
        ));
      }
      async reorderJourneySteps(journeyId, stepOrders) {
        for (const { id, stepOrder } of stepOrders) {
          await db.update(journeySteps).set({ stepOrder, updatedAt: /* @__PURE__ */ new Date() }).where(and(
            eq(journeySteps.id, id),
            eq(journeySteps.journeyId, journeyId)
          ));
        }
      }
      // Journey Session methods for persistent state
      async createJourneySession(session) {
        const [newSession] = await db.insert(journeySessions).values({
          ...session,
          currentStepIndex: session.currentStepIndex?.toString() || "0",
          completed: "false"
        }).returning();
        return newSession;
      }
      async getJourneySession(conversationId, userId) {
        const [session] = await db.select().from(journeySessions).where(and(
          eq(journeySessions.conversationId, conversationId),
          eq(journeySessions.userId, userId),
          eq(journeySessions.completed, "false")
        )).limit(1);
        return session || void 0;
      }
      async getJourneySessionByConversationId(conversationId) {
        const [session] = await db.select().from(journeySessions).where(and(
          eq(journeySessions.conversationId, conversationId),
          eq(journeySessions.completed, "false")
        )).limit(1);
        return session || void 0;
      }
      async getActiveJourneySessionByUser(userId, businessAccountId) {
        const [session] = await db.select().from(journeySessions).where(and(
          eq(journeySessions.userId, userId),
          eq(journeySessions.businessAccountId, businessAccountId),
          eq(journeySessions.completed, "false")
        )).orderBy(desc(journeySessions.createdAt)).limit(1);
        return session || void 0;
      }
      async updateJourneySession(id, updates) {
        const [updated] = await db.update(journeySessions).set({
          ...updates.currentStepIndex !== void 0 && { currentStepIndex: updates.currentStepIndex.toString() },
          ...updates.completed && { completed: updates.completed },
          ...updates.completedAt && { completedAt: updates.completedAt },
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(journeySessions.id, id)).returning();
        return updated;
      }
      async deleteJourneySession(conversationId, userId) {
        await db.delete(journeySessions).where(and(
          eq(journeySessions.conversationId, conversationId),
          eq(journeySessions.userId, userId)
        ));
      }
      // Visitor Session methods (widget analytics)
      async createVisitorSession(session) {
        const [newSession] = await db.insert(visitorSessions).values(session).returning();
        return newSession;
      }
      async getVisitorSessionByToken(sessionToken, businessAccountId) {
        const [session] = await db.select().from(visitorSessions).where(and(
          eq(visitorSessions.sessionToken, sessionToken),
          eq(visitorSessions.businessAccountId, businessAccountId)
        )).limit(1);
        return session || void 0;
      }
      async updateVisitorSession(id, updates) {
        const [updated] = await db.update(visitorSessions).set({
          ...updates,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(visitorSessions.id, id)).returning();
        return updated;
      }
      async getVisitorSessions(businessAccountId, filters) {
        let query = db.select().from(visitorSessions).where(eq(visitorSessions.businessAccountId, businessAccountId));
        const conditions = [eq(visitorSessions.businessAccountId, businessAccountId)];
        if (filters?.fromDate) {
          conditions.push(gte(visitorSessions.sessionStartedAt, new Date(filters.fromDate)));
        }
        if (filters?.toDate) {
          conditions.push(lte(visitorSessions.sessionStartedAt, new Date(filters.toDate)));
        }
        return await db.select().from(visitorSessions).where(and(...conditions)).orderBy(desc(visitorSessions.sessionStartedAt));
      }
      async getVisitorSessionStats(businessAccountId, filters) {
        const conditions = [eq(visitorSessions.businessAccountId, businessAccountId)];
        if (filters?.fromDate) {
          conditions.push(gte(visitorSessions.sessionStartedAt, new Date(filters.fromDate)));
        }
        if (filters?.toDate) {
          conditions.push(lte(visitorSessions.sessionStartedAt, new Date(filters.toDate)));
        }
        const sessions2 = await db.select().from(visitorSessions).where(and(...conditions));
        const totalVisitors = sessions2.length;
        const engagedVisitors = sessions2.filter((s) => parseInt(s.messagesCount || "0") > 0).length;
        const totalMessages = sessions2.reduce((sum, s) => sum + parseInt(s.messagesCount || "0"), 0);
        const leadConditions = [eq(leads.businessAccountId, businessAccountId)];
        if (filters?.fromDate) {
          leadConditions.push(gte(leads.createdAt, new Date(filters.fromDate)));
        }
        if (filters?.toDate) {
          leadConditions.push(lte(leads.createdAt, new Date(filters.toDate)));
        }
        const leadsCount = await db.select().from(leads).where(and(...leadConditions));
        const leadsGenerated = leadsCount.length;
        const avgSessionDuration = totalVisitors > 0 ? sessions2.reduce((sum, s) => sum + parseInt(s.sessionDurationSeconds || "0"), 0) / totalVisitors : 0;
        const deviceBreakdown = {
          desktop: sessions2.filter((s) => s.deviceType === "desktop").length,
          mobile: sessions2.filter((s) => s.deviceType === "mobile").length,
          tablet: sessions2.filter((s) => s.deviceType === "tablet").length
        };
        const countryMap = {};
        sessions2.forEach((s) => {
          if (s.country) {
            countryMap[s.country] = (countryMap[s.country] || 0) + 1;
          }
        });
        const topCountries = Object.entries(countryMap).map(([country, count2]) => ({ country, count: count2 })).sort((a, b) => b.count - a.count).slice(0, 10);
        const cityMap = {};
        sessions2.forEach((s) => {
          if (s.city) {
            cityMap[s.city] = (cityMap[s.city] || 0) + 1;
          }
        });
        const topCities = Object.entries(cityMap).map(([city, count2]) => ({ city, count: count2 })).sort((a, b) => b.count - a.count).slice(0, 10);
        const referrerMap = {};
        sessions2.forEach((s) => {
          if (s.referrer) {
            try {
              const url = new URL(s.referrer);
              const domain = url.hostname;
              referrerMap[domain] = (referrerMap[domain] || 0) + 1;
            } catch {
              referrerMap[s.referrer] = (referrerMap[s.referrer] || 0) + 1;
            }
          }
        });
        const topReferrers = Object.entries(referrerMap).map(([referrer, count2]) => ({ referrer, count: count2 })).sort((a, b) => b.count - a.count).slice(0, 10);
        return {
          totalVisitors,
          engagedVisitors,
          totalMessages,
          leadsGenerated,
          avgSessionDuration: Math.round(avgSessionDuration),
          deviceBreakdown,
          topCountries,
          topCities,
          topReferrers
        };
      }
      // Account Group methods
      async createAccountGroup(group) {
        const [newGroup] = await db.insert(accountGroups).values(group).returning();
        return newGroup;
      }
      async getAccountGroup(id) {
        const [group] = await db.select().from(accountGroups).where(eq(accountGroups.id, id));
        return group || void 0;
      }
      async getAccountGroupsByOwner(ownerUserId) {
        return await db.select().from(accountGroups).where(eq(accountGroups.ownerUserId, ownerUserId));
      }
      async updateAccountGroup(id, updates) {
        const [group] = await db.update(accountGroups).set({ ...updates, updatedAt: /* @__PURE__ */ new Date() }).where(eq(accountGroups.id, id)).returning();
        return group;
      }
      async deleteAccountGroup(id) {
        await db.delete(accountGroups).where(eq(accountGroups.id, id));
      }
      // Account Group Member methods
      async addAccountToGroup(member) {
        const [newMember] = await db.insert(accountGroupMembers).values(member).returning();
        return newMember;
      }
      async removeAccountFromGroup(groupId, businessAccountId) {
        await db.delete(accountGroupMembers).where(
          and(
            eq(accountGroupMembers.groupId, groupId),
            eq(accountGroupMembers.businessAccountId, businessAccountId)
          )
        );
      }
      async getGroupMembers(groupId) {
        const members = await db.select().from(accountGroupMembers).innerJoin(businessAccounts, eq(accountGroupMembers.businessAccountId, businessAccounts.id)).where(eq(accountGroupMembers.groupId, groupId)).orderBy(desc(accountGroupMembers.isPrimary));
        return members.map((m) => ({
          ...m.account_group_members,
          businessAccount: m.business_accounts
        }));
      }
      async getLinkedAccounts(businessAccountId) {
        const [membership] = await db.select().from(accountGroupMembers).where(eq(accountGroupMembers.businessAccountId, businessAccountId));
        if (!membership) return [];
        return await this.getGroupMembers(membership.groupId);
      }
      async setPrimaryAccount(groupId, businessAccountId) {
        await db.update(accountGroupMembers).set({ isPrimary: "false" }).where(eq(accountGroupMembers.groupId, groupId));
        await db.update(accountGroupMembers).set({ isPrimary: "true" }).where(
          and(
            eq(accountGroupMembers.groupId, groupId),
            eq(accountGroupMembers.businessAccountId, businessAccountId)
          )
        );
      }
      async isAccountLinked(businessAccountId) {
        const [membership] = await db.select().from(accountGroupMembers).where(eq(accountGroupMembers.businessAccountId, businessAccountId));
        return !!membership;
      }
      async getAccountGroupForBusiness(businessAccountId) {
        const [membership] = await db.select().from(accountGroupMembers).innerJoin(accountGroups, eq(accountGroupMembers.groupId, accountGroups.id)).where(eq(accountGroupMembers.businessAccountId, businessAccountId));
        return membership?.account_groups || void 0;
      }
    };
    storage = new DatabaseStorage();
  }
});

// server/services/journeyService.ts
var journeyService_exports = {};
__export(journeyService_exports, {
  journeyService: () => journeyService
});
import { eq as eq3, and as and3 } from "drizzle-orm";
var JourneyService, journeyService;
var init_journeyService = __esm({
  "server/services/journeyService.ts"() {
    "use strict";
    init_storage();
    init_schema();
    init_db();
    JourneyService = class {
      // PRIMARY: Map conversationId -> JourneyState
      activeJourneys = /* @__PURE__ */ new Map();
      // SECONDARY INDEX: Map ${userId}_${businessAccountId} -> Set of conversationIds
      // Used for cleanup and lookups when conversationId is unknown
      userJourneysIndex = /* @__PURE__ */ new Map();
      getSessionKey(userId, businessAccountId) {
        return `${userId}_${businessAccountId}`;
      }
      addToUserIndex(userId, businessAccountId, conversationId) {
        const sessionKey = this.getSessionKey(userId, businessAccountId);
        if (!this.userJourneysIndex.has(sessionKey)) {
          this.userJourneysIndex.set(sessionKey, /* @__PURE__ */ new Set());
        }
        this.userJourneysIndex.get(sessionKey).add(conversationId);
      }
      removeFromUserIndex(userId, businessAccountId, conversationId) {
        const sessionKey = this.getSessionKey(userId, businessAccountId);
        const conversations2 = this.userJourneysIndex.get(sessionKey);
        if (conversations2) {
          conversations2.delete(conversationId);
          if (conversations2.size === 0) {
            this.userJourneysIndex.delete(sessionKey);
          }
        }
      }
      async initializeJourney(userId, businessAccountId, conversationId, journeyId) {
        if (this.activeJourneys.has(conversationId)) {
          return this.activeJourneys.get(conversationId);
        }
        const journey = await storage.getJourney(journeyId, businessAccountId);
        if (!journey || journey.status !== "active") {
          return null;
        }
        const steps = await storage.getJourneySteps(journeyId);
        if (steps.length === 0) {
          return null;
        }
        const journeyState = {
          sessionId: "",
          // Will be set after DB session is created
          journeyId: journey.id,
          conversationId,
          userId,
          businessAccountId,
          currentStepIndex: 0,
          responses: /* @__PURE__ */ new Map(),
          completed: false,
          awaitingFirstUserResponse: true
          // New journey, awaiting first question to be asked
        };
        this.activeJourneys.set(conversationId, journeyState);
        this.addToUserIndex(userId, businessAccountId, conversationId);
        console.log("[Journey] Initialized journey:", journeyId, "for conversation:", conversationId);
        return journeyState;
      }
      async getCurrentStep(conversationId) {
        const state = this.activeJourneys.get(conversationId);
        if (!state || state.completed) {
          return null;
        }
        const steps = await storage.getJourneySteps(state.journeyId);
        const sortedSteps = steps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
        if (state.currentStepIndex >= sortedSteps.length) {
          state.completed = true;
          return null;
        }
        return sortedSteps[state.currentStepIndex];
      }
      async recordResponse(conversationId, response) {
        const state = this.activeJourneys.get(conversationId);
        if (!state || state.completed) {
          return false;
        }
        const steps = await storage.getJourneySteps(state.journeyId);
        const sortedSteps = steps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
        const currentStep = sortedSteps[state.currentStepIndex];
        if (!currentStep) {
          return false;
        }
        state.responses.set(currentStep.id, response);
        try {
          await db.insert(journeyResponses).values({
            sessionId: state.sessionId,
            journeyId: state.journeyId,
            conversationId,
            stepId: currentStep.id,
            response
          });
        } catch (error) {
          console.error("[Journey] Error storing response:", error);
        }
        const nextStepIndex = await this.determineNextStep(currentStep, response, sortedSteps, state.currentStepIndex);
        state.currentStepIndex = nextStepIndex;
        try {
          const dbSession = await storage.getJourneySessionByConversationId(conversationId);
          if (dbSession) {
            await storage.updateJourneySession(dbSession.id, {
              currentStepIndex: state.currentStepIndex
            });
          }
        } catch (error) {
          console.error("[Journey] Error updating database session:", error);
        }
        if (state.currentStepIndex >= sortedSteps.length) {
          state.completed = true;
          console.log("[Journey] Journey completed for conversation:", conversationId);
          try {
            const dbSession = await storage.getJourneySessionByConversationId(conversationId);
            if (dbSession) {
              await storage.updateJourneySession(dbSession.id, {
                completed: "true",
                completedAt: /* @__PURE__ */ new Date()
              });
            }
          } catch (error) {
            console.error("[Journey] Error marking session as completed:", error);
          }
          setTimeout(() => {
            this.resetJourney(conversationId);
          }, 5e3);
        }
        return true;
      }
      async markJourneyPrompted(conversationId) {
        const state = this.activeJourneys.get(conversationId);
        if (state) {
          state.awaitingFirstUserResponse = false;
        }
      }
      async clearKeywordTriggerFlag(conversationId) {
        const state = this.activeJourneys.get(conversationId);
        if (state) {
          state.triggeredByKeyword = false;
        }
      }
      // Get journey by conversationId (primary method)
      async getJourneyState(conversationId) {
        if (this.activeJourneys.has(conversationId)) {
          const state = this.activeJourneys.get(conversationId);
          if (state.completed) {
            await this.resetJourney(conversationId);
            return null;
          }
          return state;
        }
        const dbSession = await storage.getJourneySessionByConversationId(conversationId);
        if (!dbSession || dbSession.completed !== "false") {
          return null;
        }
        const journeyState = {
          sessionId: dbSession.id,
          // Populate sessionId from DB session
          journeyId: dbSession.journeyId,
          conversationId: dbSession.conversationId,
          userId: dbSession.userId,
          businessAccountId: dbSession.businessAccountId,
          currentStepIndex: Number(dbSession.currentStepIndex),
          responses: /* @__PURE__ */ new Map(),
          // Responses are already persisted in journey_responses table
          completed: false,
          awaitingFirstUserResponse: false
          // Hydrated from DB, already in progress
        };
        this.activeJourneys.set(conversationId, journeyState);
        this.addToUserIndex(dbSession.userId, dbSession.businessAccountId, conversationId);
        console.log("[Journey] Hydrated journey state from database for conversation:", conversationId);
        return journeyState;
      }
      // Get journey by userId/businessAccountId (for backward compatibility during transition)
      // This returns THE FIRST active journey for this user (if multiple conversations exist)
      async getJourneyStateByUser(userId, businessAccountId) {
        const sessionKey = this.getSessionKey(userId, businessAccountId);
        const conversationIds = this.userJourneysIndex.get(sessionKey);
        if (conversationIds && conversationIds.size > 0) {
          const firstConversationId = conversationIds.values().next().value;
          if (firstConversationId) {
            return this.getJourneyState(firstConversationId);
          }
        }
        const dbSession = await storage.getActiveJourneySessionByUser(userId, businessAccountId);
        if (dbSession) {
          return this.getJourneyState(dbSession.conversationId);
        }
        return null;
      }
      // Primary method: Get or start journey by conversationId
      async getOrStartJourney(conversationId, userId, businessAccountId, userMessage) {
        console.log("[Journey] getOrStartJourney called for conversation:", conversationId, "message:", userMessage);
        const sessionKey = this.getSessionKey(userId, businessAccountId);
        const userConversations = this.userJourneysIndex.get(sessionKey);
        if (userConversations) {
          for (const otherConvId of Array.from(userConversations)) {
            if (otherConvId !== conversationId) {
              console.log("[Journey] Clearing stale journey from different conversation:", otherConvId);
              await this.resetJourney(otherConvId);
              const dbSession = await storage.getJourneySessionByConversationId(otherConvId);
              if (dbSession) {
                console.log("[Journey] Abandoning database session for conversation:", otherConvId);
                await storage.updateJourneySession(dbSession.id, {
                  completed: "abandoned",
                  completedAt: /* @__PURE__ */ new Date()
                });
              }
            }
          }
        }
        const allUserSessions = await db.select().from(journeySessions).where(and3(
          eq3(journeySessions.userId, userId),
          eq3(journeySessions.businessAccountId, businessAccountId),
          eq3(journeySessions.completed, "false")
        ));
        for (const session of allUserSessions) {
          if (session.conversationId !== conversationId) {
            console.log("[Journey] Found stale DB session for different conversation:", session.conversationId, "- abandoning");
            await storage.updateJourneySession(session.id, {
              completed: "abandoned",
              completedAt: /* @__PURE__ */ new Date()
            });
          }
        }
        const existingState = await this.getJourneyState(conversationId);
        if (existingState) {
          console.log("[Journey] Existing journey state found for conversation:", conversationId);
          return existingState;
        }
        const journeys = await storage.getAllJourneys(businessAccountId);
        const activeJourneys = journeys.filter((j) => j.status === "active");
        console.log("[Journey] Total journeys:", journeys.length, "Active journeys:", activeJourneys.length);
        if (userMessage) {
          const lowerMessage = userMessage.toLowerCase().trim();
          console.log("[Journey] Checking keyword triggers for message:", lowerMessage);
          for (const journey of activeJourneys) {
            console.log("[Journey] Checking journey:", journey.name, "triggerKeywords:", journey.triggerKeywords);
            if (journey.triggerKeywords) {
              try {
                const keywords = JSON.parse(journey.triggerKeywords);
                console.log("[Journey] Parsed keywords for", journey.name, ":", keywords);
                const matched = keywords.some((keyword) => {
                  const lowerKeyword = keyword.toLowerCase().trim();
                  const keywordWords = lowerKeyword.split(/\s+/);
                  const allWordsPresent = keywordWords.every(
                    (word) => lowerMessage.includes(word)
                  );
                  console.log("[Journey] Testing keyword:", keyword, "(", lowerKeyword, ") - Match:", allWordsPresent);
                  return allWordsPresent;
                });
                if (matched) {
                  console.log("[Journey] \u2713 Keyword-triggered journey:", journey.id, "matched keyword in:", userMessage);
                  const completedSession = await db.select().from(journeySessions).where(and3(
                    eq3(journeySessions.conversationId, conversationId),
                    eq3(journeySessions.journeyId, journey.id),
                    eq3(journeySessions.completed, "true")
                  )).limit(1);
                  if (completedSession.length > 0) {
                    console.log("[Journey] \u26A0\uFE0F Journey already completed in this conversation - skipping re-trigger");
                    console.log("[Journey] User can start fresh journey after conversation reset (page refresh)");
                    return null;
                  }
                  const newState = await this.startJourney(conversationId, userId, businessAccountId, journey.id);
                  if (newState) {
                    newState.triggeredByKeyword = true;
                  }
                  return newState;
                }
              } catch (error) {
                console.error("[Journey] Error parsing trigger keywords for journey:", journey.id, error);
              }
            }
          }
          console.log("[Journey] No keyword matches found");
        }
        return null;
      }
      // Start journey for a specific conversation
      async startJourney(conversationId, userId, businessAccountId, journeyId) {
        console.log("[Journey] Starting journey:", journeyId, "for conversation:", conversationId);
        const sessionKey = this.getSessionKey(userId, businessAccountId);
        const userConversations = this.userJourneysIndex.get(sessionKey);
        if (userConversations) {
          for (const otherConvId of Array.from(userConversations)) {
            if (otherConvId !== conversationId) {
              console.log("[Journey] Clearing stale in-memory journey from conversation:", otherConvId);
              await this.resetJourney(otherConvId);
              const dbSession = await storage.getJourneySessionByConversationId(otherConvId);
              if (dbSession) {
                await storage.updateJourneySession(dbSession.id, {
                  completed: "abandoned",
                  completedAt: /* @__PURE__ */ new Date()
                });
              }
            }
          }
        }
        const allUserSessions = await db.select().from(journeySessions).where(and3(
          eq3(journeySessions.userId, userId),
          eq3(journeySessions.businessAccountId, businessAccountId),
          eq3(journeySessions.completed, "false")
        ));
        for (const session of allUserSessions) {
          if (session.conversationId !== conversationId) {
            console.log("[Journey] Found stale DB session for different conversation:", session.conversationId, "- abandoning");
            await storage.updateJourneySession(session.id, {
              completed: "abandoned",
              completedAt: /* @__PURE__ */ new Date()
            });
          }
        }
        const existingConvSession = await storage.getJourneySessionByConversationId(conversationId);
        if (existingConvSession) {
          if (existingConvSession.journeyId === journeyId) {
            console.log("[Journey] Resuming existing journey session for conversation:", conversationId);
            return await this.getJourneyState(conversationId);
          } else {
            console.log("[Journey] Abandoning previous journey for new one:", journeyId);
            await storage.updateJourneySession(existingConvSession.id, {
              completed: "abandoned",
              completedAt: /* @__PURE__ */ new Date()
            });
          }
        }
        await this.resetJourney(conversationId);
        const state = await this.initializeJourney(userId, businessAccountId, conversationId, journeyId);
        if (!state) {
          return null;
        }
        try {
          const dbSession = await storage.createJourneySession({
            journeyId: state.journeyId,
            conversationId,
            businessAccountId,
            userId,
            currentStepIndex: 0
          });
          state.sessionId = dbSession.id;
          console.log("[Journey] Created persistent journey session in database:", dbSession.id);
        } catch (error) {
          console.error("[Journey] Error creating database session:", error);
          return null;
        }
        return state;
      }
      isJourneyActive(conversationId) {
        const state = this.activeJourneys.get(conversationId);
        return state !== void 0 && !state.completed;
      }
      /**
       * Shared completion helper - consistently marks journey as completed
       * Use this instead of manually setting completion flags to ensure proper cleanup
       */
      /**
       * ENGINE-DRIVEN MODE: Advance to next step in journey
       */
      async advanceToNextStep(conversationId) {
        const state = this.activeJourneys.get(conversationId);
        if (!state || state.completed) {
          return;
        }
        state.currentStepIndex++;
        console.log("[Journey] Advanced to step index:", state.currentStepIndex);
        try {
          const dbSession = await storage.getJourneySessionByConversationId(conversationId);
          if (dbSession) {
            await storage.updateJourneySession(dbSession.id, {
              currentStepIndex: state.currentStepIndex
            });
          }
        } catch (error) {
          console.error("[Journey] Error updating step index in database:", error);
        }
      }
      async completeJourney(conversationId) {
        const state = this.activeJourneys.get(conversationId);
        if (!state) {
          console.warn("[Journey] Cannot complete - no active journey for conversation:", conversationId);
          return;
        }
        state.completed = true;
        console.log("[Journey] Journey completed for conversation:", conversationId);
        try {
          const dbSession = await storage.getJourneySessionByConversationId(conversationId);
          if (dbSession) {
            await storage.updateJourneySession(dbSession.id, {
              completed: "true",
              completedAt: /* @__PURE__ */ new Date()
            });
          }
        } catch (error) {
          console.error("[Journey] Error marking session as completed:", error);
        }
        setTimeout(() => {
          this.resetJourney(conversationId);
        }, 5e3);
      }
      async resetJourney(conversationId) {
        const state = this.activeJourneys.get(conversationId);
        this.activeJourneys.delete(conversationId);
        if (state) {
          this.removeFromUserIndex(state.userId, state.businessAccountId, conversationId);
        }
        console.log("[Journey] Reset in-memory journey state for conversation:", conversationId);
      }
      async getAllResponses(conversationId) {
        const state = this.activeJourneys.get(conversationId);
        if (!state) {
          return /* @__PURE__ */ new Map();
        }
        return state.responses;
      }
      // Check if journey is active for this specific conversation
      isJourneyForConversation(conversationId) {
        return this.activeJourneys.has(conversationId) && !this.activeJourneys.get(conversationId).completed;
      }
      /**
       * Determine the next step index based on conditional branching rules
       * Returns the index of the next step to execute
       */
      async determineNextStep(currentStep, userResponse, allSteps, currentIndex) {
        if (!currentStep.branchingCondition) {
          return currentIndex + 1;
        }
        try {
          const branchingConfig = JSON.parse(currentStep.branchingCondition);
          if (branchingConfig.routes && Array.isArray(branchingConfig.routes)) {
            const normalizedResponse = userResponse.trim().toLowerCase();
            for (const route of branchingConfig.routes) {
              const { matchType, matchValue, targetStepId } = route;
              let isMatch = false;
              switch (matchType) {
                case "contains":
                  isMatch = normalizedResponse.includes(matchValue.trim().toLowerCase());
                  break;
                case "exact":
                  isMatch = normalizedResponse === matchValue.trim().toLowerCase();
                  break;
                case "regex":
                  try {
                    const regex = new RegExp(matchValue, "i");
                    isMatch = regex.test(userResponse.trim());
                  } catch (e) {
                    console.error("[Journey] Invalid regex pattern:", matchValue, e);
                  }
                  break;
                case "any":
                  isMatch = true;
                  break;
                default:
                  console.warn("[Journey] Unknown match type:", matchType);
              }
              if (isMatch && targetStepId) {
                const targetIndex = allSteps.findIndex((s) => s.id === targetStepId);
                if (targetIndex === -1) {
                  console.warn("[Journey] Target step not found:", targetStepId);
                  continue;
                }
                if (targetIndex <= currentIndex) {
                  console.warn("[Journey] Invalid branch target: cannot jump to same or earlier step (loop prevention)");
                  continue;
                }
                console.log(`[Journey] Branching: User said "${userResponse}" \u2192 Jumping to step ${targetIndex} (${allSteps[targetIndex].questionText})`);
                return targetIndex;
              }
            }
            if (branchingConfig.defaultNextStepId) {
              const defaultIndex = allSteps.findIndex((s) => s.id === branchingConfig.defaultNextStepId);
              if (defaultIndex !== -1 && defaultIndex > currentIndex) {
                console.log("[Journey] Using default branch to step:", defaultIndex);
                return defaultIndex;
              } else if (defaultIndex !== -1 && defaultIndex <= currentIndex) {
                console.warn("[Journey] Invalid default target: cannot jump to same or earlier step");
              }
            }
          }
          if (branchingConfig.if && branchingConfig.goToStep !== void 0) {
            const normalizedResponse = userResponse.trim().toLowerCase();
            const condition = branchingConfig.if.trim().toLowerCase();
            if (normalizedResponse.includes(condition)) {
              const targetStep = Number(branchingConfig.goToStep);
              if (targetStep > currentIndex) {
                console.log(`[Journey] Legacy branching: condition "${condition}" matched \u2192 Step ${targetStep}`);
                return targetStep;
              }
            }
          }
        } catch (error) {
          console.error("[Journey] Error parsing branching condition:", error);
        }
        return currentIndex + 1;
      }
    };
    journeyService = new JourneyService();
  }
});

// server/services/businessContextCache.ts
var businessContextCache_exports = {};
__export(businessContextCache_exports, {
  BusinessContextCache: () => BusinessContextCache,
  businessContextCache: () => businessContextCache
});
var BusinessContextCache, businessContextCache;
var init_businessContextCache = __esm({
  "server/services/businessContextCache.ts"() {
    "use strict";
    BusinessContextCache = class {
      cache = /* @__PURE__ */ new Map();
      TTL_MS = 5 * 60 * 1e3;
      // 5 minutes
      async getOrFetch(key, fetchFn) {
        const now = Date.now();
        const cached = this.cache.get(key);
        if (cached && now - cached.timestamp < this.TTL_MS) {
          console.log(`[Cache HIT] ${key} (age: ${Math.round((now - cached.timestamp) / 1e3)}s)`);
          return cached.data;
        }
        console.log(`[Cache MISS] ${key} - fetching fresh data`);
        const data = await fetchFn();
        this.cache.set(key, {
          data,
          timestamp: now
        });
        return data;
      }
      invalidate(key) {
        this.cache.delete(key);
        console.log(`[Cache INVALIDATE] ${key}`);
      }
      invalidatePattern(pattern) {
        let count2 = 0;
        for (const key of Array.from(this.cache.keys())) {
          if (pattern.test(key)) {
            this.cache.delete(key);
            count2++;
          }
        }
        console.log(`[Cache INVALIDATE PATTERN] ${pattern} - removed ${count2} entries`);
      }
      clear() {
        const size = this.cache.size;
        this.cache.clear();
        console.log(`[Cache CLEAR] Removed ${size} entries`);
      }
      cleanupExpired() {
        const now = Date.now();
        let removed = 0;
        for (const [key, entry] of Array.from(this.cache.entries())) {
          if (now - entry.timestamp >= this.TTL_MS) {
            this.cache.delete(key);
            removed++;
          }
        }
        if (removed > 0) {
          console.log(`[Cache CLEANUP] Removed ${removed} expired entries`);
        }
      }
      startCleanupInterval() {
        setInterval(() => {
          this.cleanupExpired();
        }, 60 * 1e3);
      }
    };
    businessContextCache = new BusinessContextCache();
    businessContextCache.startCleanupInterval();
  }
});

// server/services/aiLearningService.ts
var aiLearningService_exports = {};
__export(aiLearningService_exports, {
  aiLearningService: () => aiLearningService
});
var AILearningService, aiLearningService;
var init_aiLearningService = __esm({
  "server/services/aiLearningService.ts"() {
    "use strict";
    init_storage();
    AILearningService = class {
      /**
       * Store a learning example when human corrects AI or customer is dissatisfied
       */
      async storeLearningExample(businessAccountId, ticketId, learningExample) {
        try {
          await storage.createFaq({
            businessAccountId,
            question: `[AI_LEARNING:${learningExample.feedback}] ${learningExample.originalQuestion}`,
            answer: learningExample.betterResponse,
            category: `ai_learning_${learningExample.category}`
          });
          console.log(`[AILearning] Stored learning example from ticket ${ticketId}:`, {
            question: learningExample.originalQuestion.substring(0, 50),
            feedback: learningExample.feedback
          });
          await storage.createTicketMessage({
            ticketId,
            senderName: "AI Learning System",
            senderType: "agent",
            message: `\u{1F4DA} AI Learning: Stored improved response for future reference. This interaction will help AI provide better responses to similar questions.`,
            messageType: "text",
            isInternal: "true",
            aiDrafted: "false"
          });
        } catch (error) {
          console.error("[AILearning] Error storing learning example:", error);
        }
      }
      /**
       * Store negative feedback when AI auto-resolution fails
       */
      async learnFromFailedAutoResolution(businessAccountId, ticketId, originalIssue, aiAttempt, customerComplaint, humanResolution = null) {
        try {
          const learningExample = {
            originalQuestion: originalIssue,
            aiResponse: aiAttempt,
            betterResponse: humanResolution || `Customer was dissatisfied. Complaint: ${customerComplaint}. Requires human intervention for: ${originalIssue}`,
            feedback: "negative",
            context: `Customer complaint after AI resolution: ${customerComplaint}`,
            category: "failed_auto_resolution"
          };
          await this.storeLearningExample(businessAccountId, ticketId, learningExample);
          console.log(`[AILearning] Learned from failed auto-resolution for ticket ${ticketId}`);
        } catch (error) {
          console.error("[AILearning] Error learning from failed resolution:", error);
        }
      }
      /**
       * Store positive feedback when AI auto-resolution succeeds
       */
      async learnFromSuccessfulAutoResolution(businessAccountId, ticketId, issue, aiSolution) {
        try {
          const learningExample = {
            originalQuestion: issue,
            aiResponse: aiSolution,
            betterResponse: aiSolution,
            feedback: "positive",
            context: "Customer confirmed satisfaction with AI resolution",
            category: "successful_auto_resolution"
          };
          await this.storeLearningExample(businessAccountId, ticketId, learningExample);
          console.log(`[AILearning] Reinforced successful pattern for ticket ${ticketId}`);
        } catch (error) {
          console.error("[AILearning] Error learning from successful resolution:", error);
        }
      }
      /**
       * Learn when human agent provides a better response than AI suggested
       */
      async learnFromHumanCorrection(businessAccountId, ticketId, originalIssue, aiDraft, humanResponse, ticketCategory) {
        try {
          if (this.isSimilarEnough(aiDraft, humanResponse)) {
            console.log(`[AILearning] Human response too similar to AI draft - not storing as learning example`);
            return;
          }
          const learningExample = {
            originalQuestion: originalIssue,
            aiResponse: aiDraft,
            betterResponse: humanResponse,
            feedback: "negative",
            context: "Human agent provided better response",
            category: ticketCategory
          };
          await this.storeLearningExample(businessAccountId, ticketId, learningExample);
          console.log(`[AILearning] Learned from human correction for ticket ${ticketId}`);
        } catch (error) {
          console.error("[AILearning] Error learning from human correction:", error);
        }
      }
      /**
       * Check if two responses are similar (to avoid storing minor edits)
       */
      isSimilarEnough(response1, response2) {
        const cleanedR1 = response1.toLowerCase().trim();
        const cleanedR2 = response2.toLowerCase().trim();
        const similarity = this.calculateSimilarity(cleanedR1, cleanedR2);
        return similarity > 0.8;
      }
      /**
       * Calculate similarity between two strings (simple Jaccard similarity)
       */
      calculateSimilarity(str1, str2) {
        const words1 = str1.split(/\s+/);
        const words2 = str2.split(/\s+/);
        const set1 = new Set(words1);
        const set2 = new Set(words2);
        const intersection = words1.filter((x) => set2.has(x)).length;
        const union = /* @__PURE__ */ new Set([...words1, ...words2]);
        return intersection / union.size;
      }
      /**
       * Get learning statistics for business
       */
      async getLearningStats(businessAccountId) {
        try {
          const allFaqs = await storage.getAllFaqs(businessAccountId);
          const learningExamples = allFaqs.filter(
            (faq) => faq.category?.startsWith("ai_learning_") || faq.question.includes("[AI_LEARNING:")
          );
          const stats = {
            totalExamples: learningExamples.length,
            positiveExamples: 0,
            negativeExamples: 0,
            categories: {}
          };
          learningExamples.forEach((example) => {
            if (example.question.includes("[AI_LEARNING:positive]")) stats.positiveExamples++;
            if (example.question.includes("[AI_LEARNING:negative]")) stats.negativeExamples++;
            const category = example.category || "general";
            stats.categories[category] = (stats.categories[category] || 0) + 1;
          });
          return stats;
        } catch (error) {
          console.error("[AILearning] Error getting learning stats:", error);
          return {
            totalExamples: 0,
            positiveExamples: 0,
            negativeExamples: 0,
            categories: {}
          };
        }
      }
    };
    aiLearningService = new AILearningService();
  }
});

// server/websiteAnalysisService.ts
var websiteAnalysisService_exports = {};
__export(websiteAnalysisService_exports, {
  WebsiteAnalysisService: () => WebsiteAnalysisService,
  websiteAnalysisService: () => websiteAnalysisService
});
import OpenAI4 from "openai";
import * as cheerio from "cheerio";
import { promises as dns } from "dns";
var WebsiteAnalysisService, websiteAnalysisService;
var init_websiteAnalysisService = __esm({
  "server/websiteAnalysisService.ts"() {
    "use strict";
    init_storage();
    WebsiteAnalysisService = class {
      /**
       * Detect obviously fake or placeholder patterns in data
       */
      isSuspiciousData(value, fieldType) {
        if (!value || value.trim() === "") return true;
        const lowerValue = value.toLowerCase();
        const trimmedValue = value.trim();
        const placeholderPatterns = [
          /example\.com/i,
          /\btest\b/i,
          /\bdemo\b/i,
          /\bplaceholder\b/i,
          /\bsample\b/i,
          /xxx[-\s]?xxx/i,
          /\bN\/A\b/i,
          /\bnone\b/i,
          /\bunknown\b/i
        ];
        if (placeholderPatterns.some((pattern) => pattern.test(value))) {
          return true;
        }
        if (fieldType === "phone") {
          const digitsOnly = value.replace(/\D/g, "");
          if (digitsOnly.length < 7 || digitsOnly.length > 15) return true;
          if (/(?:0123|1234|2345|3456|4567|5678|6789|7890|012345|123456|234567|345678|456789|567890)/.test(digitsOnly)) return true;
          if (/(?:9876|8765|7654|6543|5432|4321|3210|987654|876543|765432|654321)/.test(digitsOnly)) return true;
          if (/(\d)\1{2,}/.test(digitsOnly)) return true;
          if (/^0+$/.test(digitsOnly)) return true;
          if (/x{3,}/i.test(value)) return true;
          if (/555[-\s]?0100|800[-\s]?000[-\s]?0000/.test(value)) return true;
        }
        if (fieldType === "email") {
          if (/^(info|contact|hello|support|admin|sales|mail|email|test|demo|placeholder|sample)@/i.test(trimmedValue)) {
            if (/example|test|demo|placeholder|sample|yourdomain|yourcompany|company|business|website/i.test(trimmedValue)) {
              return true;
            }
          }
          if (/@(example|test|demo|placeholder|sample|yourdomain|yourcompany)\.com$/i.test(trimmedValue)) return true;
          if (!trimmedValue.includes("@") || !trimmedValue.includes(".")) return true;
        }
        if (fieldType === "address") {
          if (/^(1|10|100|1000|123|234|345|456|567|678|789)\s/i.test(trimmedValue)) return true;
          if (/\b(main|first|second|third|maple|oak|street|avenue|road|lane|drive|way|boulevard)\b/i.test(lowerValue)) {
            const genericCount = (lowerValue.match(/\b(main|first|second|third|maple|oak|street|avenue|road|lane|drive|way|city|state|country|zip|zipcode)\b/gi) || []).length;
            if (genericCount >= 3) return true;
          }
          if (/\b(city|state|country|zip|zipcode|postal)\b/i.test(lowerValue) && !/\b\d{5}\b/.test(trimmedValue)) {
            return true;
          }
          if (trimmedValue.length < 10) return true;
          const parts = trimmedValue.split(",").map((p) => p.trim());
          if (parts.length >= 2 && parts.every((p) => p.split(" ").length <= 3)) {
            if (parts.every((p) => p.length < 15)) return true;
          }
        }
        return false;
      }
      /**
       * Verify that evidence snippet actually exists in source content
       * Balanced approach: strict enough to catch hallucinations, flexible enough for real data
       */
      verifyEvidence(evidence, sourceContent) {
        if (!evidence || !sourceContent) {
          return false;
        }
        const trimmedEvidence = evidence.trim();
        if (trimmedEvidence.length < 2) {
          return false;
        }
        const lowerEvidence = trimmedEvidence.toLowerCase();
        const lowerSource = sourceContent.toLowerCase();
        if (lowerSource.includes(lowerEvidence)) {
          return true;
        }
        const normalizedEvidence = trimmedEvidence.replace(/\s+/g, " ").toLowerCase();
        const normalizedSource = sourceContent.replace(/\s+/g, " ").toLowerCase();
        if (normalizedSource.includes(normalizedEvidence)) {
          return true;
        }
        const evidenceWords = normalizedEvidence.split(" ").filter((w) => w.length > 2);
        if (evidenceWords.length >= 2) {
          const matchCount = evidenceWords.filter((word) => normalizedSource.includes(word)).length;
          const matchRate = matchCount / evidenceWords.length;
          if (matchRate >= 0.5) {
            return true;
          }
        }
        if (evidenceWords.length === 1 && evidenceWords[0].length >= 3) {
          return normalizedSource.includes(evidenceWords[0]);
        }
        return false;
      }
      /**
       * Process raw extracted content into structured bullet points using AI
       * Extracts only business-relevant information in a readable format
       */
      async processContentToBulletPoints(rawContent, pageUrl, apiKey) {
        try {
          const openai = new OpenAI4({ apiKey });
          const systemPrompt = `You are a business analyst extracting key information from website content.
Your task is to analyze the provided content and extract ONLY the most important business-relevant information.

Format your response as clean, organized bullet points. Group related information under clear headings.

ALWAYS extract these if present (even from legal/terms/privacy pages):
- Company name, legal entity name, registration numbers
- Founders, founding year, company history
- Leadership team members and key personnel
- Business address, headquarters location
- Contact information (email, phone)
- Key products or services offered
- Important features or benefits
- Business hours or operational details
- Pricing information
- Certifications, licenses, compliance standards
- Unique policies that differentiate the business
- Data handling practices customers should know about
- Refund, warranty, or guarantee policies

IGNORE these (do not extract):
- Generic warranty disclaimers ("provided as-is", "without warranty")
- Liability limitation clauses
- Legal jargon about jurisdiction or arbitration
- Cookie consent boilerplate
- Standard indemnification clauses
- Navigation menus and headers/footers
- "Last updated" timestamps (unless part of a version or history note)

Extraction rules:
- Maximum 1-2 sentences per bullet point
- If a Terms page says "Founded by John Smith in 2020" \u2192 EXTRACT IT
- If a Privacy Policy lists company address \u2192 EXTRACT IT
- If legal text is pure disclaimers with no business facts \u2192 return "No relevant business information found on this page."
- Summarize long policy explanations into concise bullets
- Only include information explicitly stated in the content`;
          const userPrompt = `Page URL: ${pageUrl}

Raw Content:
${rawContent.substring(0, 15e3)} ${rawContent.length > 15e3 ? "(content truncated)" : ""}

Extract and organize the key business information as bullet points.`;
          const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt }
            ],
            temperature: 0.3,
            max_tokens: 1e3
          });
          const processedContent = completion.choices[0]?.message?.content?.trim();
          if (!processedContent || processedContent === "") {
            return "No relevant business information found on this page.";
          }
          return processedContent;
        } catch (error) {
          console.error("[Website Analysis] Error processing content to bullet points:", error);
          return `Content preview:
${rawContent.substring(0, 500)}...`;
        }
      }
      /**
       * Create a cancellable timeout promise
       */
      createCancellableTimeout(ms, message) {
        let timeoutId;
        const promise = new Promise((_, reject) => {
          timeoutId = setTimeout(() => reject(new Error(message)), ms);
        });
        const cancel = () => clearTimeout(timeoutId);
        return { promise, cancel };
      }
      /**
       * Find all internal pages to crawl (analyzes ALL same-domain links)
       * Returns unique internal pages with configurable limit
       */
      /**
       * Smart URL normalization - canonical form for true deduplication
       * - Lowercases hostname (LiquiBonds.in → liquibonds.in)
       * - Removes tracking params (utm_, fbclid, etc.)
       * - Sorts query parameters (?b=2&a=1 → ?a=1&b=2)
       * - Drops fragments (#section)
       * - Removes trailing slashes
       */
      normalizeUrl(url) {
        const trackingParams = /* @__PURE__ */ new Set([
          "utm_source",
          "utm_medium",
          "utm_campaign",
          "utm_content",
          "utm_term",
          "fbclid",
          "gclid",
          "msclkid",
          "mc_cid",
          "mc_eid",
          "ref",
          "source",
          "campaign",
          "_ga",
          "_gl",
          "si"
        ]);
        const hostname = url.hostname.toLowerCase();
        const protocol = url.protocol;
        const sortedParams = new URLSearchParams();
        const paramEntries = Array.from(url.searchParams.entries()).filter(([key]) => !trackingParams.has(key)).sort((a, b) => a[0].localeCompare(b[0]));
        paramEntries.forEach(([key, value]) => sortedParams.append(key, value));
        const pathname = url.pathname.replace(/\/$/, "") || "/";
        const queryString = sortedParams.toString();
        const normalized = `${protocol}//${hostname}${pathname}${queryString ? "?" + queryString : ""}`;
        return normalized;
      }
      /**
       * Calculate priority score for a URL based on business importance
       * Higher score = more important = analyzed first
       * 
       * Only matches first-level path segments (depth = 1) for high priority
       * to avoid false positives like /blog/services-update or /products/category/item
       */
      calculatePagePriority(url) {
        try {
          const urlObj = new URL(url);
          const pathLower = urlObj.pathname.toLowerCase();
          const segments = pathLower.split("/").filter((s) => s.length > 0);
          const firstSegment = segments[0] || "";
          const pathDepth = segments.length;
          if (pathDepth === 1) {
            if (/^(about|about-us|who-we-are|our-story|company|team)$/.test(firstSegment)) return 200;
            if (/^(contact|contact-us|get-in-touch|reach-us)$/.test(firstSegment)) return 190;
            if (/^(services|our-services|what-we-do|solutions)$/.test(firstSegment)) return 180;
            if (/^(products|our-products|shop|store)$/.test(firstSegment)) return 170;
            if (/^(pricing|plans|packages)$/.test(firstSegment)) return 160;
            if (/^(faq|faqs|help|support|questions)$/.test(firstSegment)) return 150;
            if (/^(features|capabilities|benefits)$/.test(firstSegment)) return 140;
            if (/^(testimonials|reviews|case-studies|success-stories)$/.test(firstSegment)) return 130;
            if (/^(careers|jobs|work-with-us|join-us)$/.test(firstSegment)) return 120;
            if (/^(locations|offices|branches|find-us)$/.test(firstSegment)) return 110;
            if (/^(blog|news|articles|insights)$/.test(firstSegment)) return 90;
            if (/^(portfolio|work|projects|gallery)$/.test(firstSegment)) return 80;
            if (/^(technology|tech|process|how-it-works)$/.test(firstSegment)) return 70;
            if (/^(partners|clients|affiliates)$/.test(firstSegment)) return 60;
            if (/^(privacy|privacy-policy|data-protection)$/.test(firstSegment)) return 40;
            if (/^(terms|tos|terms-of-service|terms-and-conditions|tnc)$/.test(firstSegment)) return 35;
            if (/^(cookies|cookie-policy)$/.test(firstSegment)) return 30;
            if (/^(legal|disclaimer|compliance)$/.test(firstSegment)) return 25;
            if (/^(sitemap|accessibility)$/.test(firstSegment)) return 20;
            return 50;
          }
          if (/^(blog|news|articles|insights|press)$/.test(firstSegment)) return 15;
          if (/^(products|shop|store|catalog)$/.test(firstSegment)) return 45;
          if (/^(services|solutions)$/.test(firstSegment)) return 42;
          return 35;
        } catch (error) {
          return 10;
        }
      }
      async findInternalPages(baseUrl, homepageHtml, maxPages = 10) {
        const $ = cheerio.load(homepageHtml);
        const parsedBase = new URL(baseUrl);
        const baseOrigin = parsedBase.origin;
        const basePath = parsedBase.pathname.replace(/\/$/, "");
        const pageMap = /* @__PURE__ */ new Map();
        let duplicatesSkipped = 0;
        console.log(`[Page Discovery] Searching for internal pages in ${baseUrl}`);
        console.log(`[Page Discovery] HTML length: ${homepageHtml.length} characters`);
        const allLinks = [];
        $("a[href]").each((_, element) => {
          const href = $(element).attr("href");
          if (!href) return;
          allLinks.push(href);
          try {
            const absoluteUrl = new URL(href, baseUrl);
            if (absoluteUrl.origin !== baseOrigin) {
              return;
            }
            const normalizedUrl = this.normalizeUrl(absoluteUrl);
            const homeNormalized = this.normalizeUrl(parsedBase);
            if (normalizedUrl === homeNormalized || normalizedUrl === `${baseOrigin}/`) {
              return;
            }
            const path5 = absoluteUrl.pathname.toLowerCase();
            const skipPatterns = [
              "/login",
              "/signup",
              "/register",
              "/cart",
              "/checkout",
              "/admin",
              "/dashboard",
              "/account",
              "/profile",
              ".pdf",
              ".jpg",
              ".jpeg",
              ".png",
              ".gif",
              ".svg",
              ".zip",
              ".doc",
              ".docx"
            ];
            if (skipPatterns.some((pattern) => path5.includes(pattern))) {
              return;
            }
            if (pageMap.has(normalizedUrl)) {
              duplicatesSkipped++;
              return;
            }
            const priority = this.calculatePagePriority(normalizedUrl);
            pageMap.set(normalizedUrl, { url: normalizedUrl, priority });
          } catch (error) {
          }
        });
        console.log(`[Page Discovery] Total links found: ${allLinks.length}`);
        console.log(`[Page Discovery] Unique internal pages found: ${pageMap.size}`);
        console.log(`[Page Discovery] Duplicates skipped (tracking param variants): ${duplicatesSkipped}`);
        const sortedPages = Array.from(pageMap.values()).sort((a, b) => b.priority - a.priority).slice(0, maxPages);
        console.log(`[Page Discovery] Selected ${sortedPages.length} pages by priority (max: ${maxPages}):`);
        sortedPages.forEach((page, index) => {
          const pageName = new URL(page.url).pathname.split("/").filter((p) => p).pop() || "root";
          console.log(`[Page Discovery]   ${index + 1}. [Priority ${page.priority}] ${page.url} (${pageName})`);
        });
        return sortedPages.map((p) => p.url);
      }
      /**
       * Scrape and analyze a website to extract business information
       * Now includes multi-page crawling for comprehensive analysis
       */
      async analyzeWebsite(websiteUrl, businessAccountId, openaiApiKey) {
        try {
          await storage.updateWebsiteAnalysisStatus(businessAccountId, "analyzing");
          console.log("[Website Analysis] Scraping homepage:", websiteUrl);
          const { content: homepageContent, html: homepageHtml } = await this.scrapeWebsiteWithHtml(websiteUrl);
          console.log("[Website Analysis] Finding internal pages...");
          const additionalPages = await this.findInternalPages(websiteUrl, homepageHtml, 10);
          console.log("[Website Analysis] Found pages to analyze:", additionalPages.length);
          const pageContentMap = /* @__PURE__ */ new Map();
          pageContentMap.set(websiteUrl, homepageContent);
          let combinedContent = `HOMEPAGE CONTENT:
${homepageContent}

`;
          for (const pageUrl of additionalPages) {
            try {
              console.log("[Website Analysis] Scraping:", pageUrl);
              const pageContent = await this.scrapeWebsite(pageUrl);
              const pageName = new URL(pageUrl).pathname.split("/").filter((p) => p).pop() || "page";
              combinedContent += `

${pageName.toUpperCase()} PAGE CONTENT:
${pageContent}
`;
              pageContentMap.set(pageUrl, pageContent);
            } catch (error) {
              console.error("[Website Analysis] Error scraping page:", pageUrl, error);
            }
          }
          console.log("[Website Analysis] Total content length:", combinedContent.length);
          const analyzedContent = await this.analyzeWithOpenAI(combinedContent, openaiApiKey);
          await storage.upsertWebsiteAnalysis(businessAccountId, {
            websiteUrl,
            status: "completed",
            analyzedContent: JSON.stringify(analyzedContent)
          });
          const allAnalyzedPages = Array.from(pageContentMap.keys());
          for (const pageUrl of allAnalyzedPages) {
            try {
              const rawContent = pageContentMap.get(pageUrl);
              if (!rawContent) {
                continue;
              }
              console.log("[Website Analysis] Processing content for:", pageUrl);
              const processedContent = await this.processContentToBulletPoints(
                rawContent,
                pageUrl,
                openaiApiKey
              );
              await storage.createAnalyzedPage({
                businessAccountId,
                pageUrl,
                extractedContent: processedContent
              });
              console.log("[Website Analysis] Saved analyzed page with processed content:", pageUrl);
            } catch (error) {
              console.error("[Website Analysis] Error saving analyzed page:", pageUrl, error);
            }
          }
          console.log(`[Website Analysis] Saved ${allAnalyzedPages.length} pages with processed content`);
          await storage.updateWebsiteAnalysisStatus(businessAccountId, "completed");
          console.log("[Website Analysis] Analysis completed successfully");
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
          console.error("[Website Analysis] Error:", errorMessage);
          await storage.updateWebsiteAnalysisStatus(businessAccountId, "failed", errorMessage);
          throw error;
        }
      }
      /**
       * Analyze multiple specific pages and optionally merge with existing data
       * @param pageUrls - Array of URLs to analyze
       * @param businessAccountId - Business account ID
       * @param openaiApiKey - OpenAI API key
       * @param appendMode - If true, merge with existing data; if false, replace
       */
      async analyzeWebsitePages(pageUrls, businessAccountId, openaiApiKey, appendMode = false) {
        console.log("[Website Analysis] Starting analysis for", pageUrls.length, "pages");
        const timeout = this.createCancellableTimeout(
          3e5,
          "Website analysis timed out after 5 minutes. The website may be too slow or unresponsive."
        );
        try {
          await Promise.race([
            this.performAnalysis(pageUrls, businessAccountId, openaiApiKey, appendMode),
            timeout.promise
          ]);
          timeout.cancel();
        } catch (error) {
          timeout.cancel();
          const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
          console.error("[Website Analysis] Error:", errorMessage);
          await storage.updateWebsiteAnalysisStatus(businessAccountId, "failed", errorMessage);
          throw error;
        }
      }
      async performAnalysis(pageUrls, businessAccountId, openaiApiKey, appendMode) {
        try {
          await storage.updateWebsiteAnalysisStatus(businessAccountId, "analyzing");
          console.log("[Website Analysis] Analyzing", pageUrls.length, "pages in", appendMode ? "append" : "replace", "mode");
          let combinedContent = "";
          const pageContentMap = /* @__PURE__ */ new Map();
          for (const pageUrl of pageUrls) {
            try {
              console.log("[Website Analysis] Scraping:", pageUrl);
              const pageContent = await this.scrapeWebsite(pageUrl);
              const pageName = new URL(pageUrl).pathname.split("/").filter((p) => p).pop() || "page";
              combinedContent += `${pageName.toUpperCase()} PAGE (${pageUrl}):
${pageContent}

`;
              pageContentMap.set(pageUrl, pageContent);
            } catch (error) {
              console.error("[Website Analysis] Error scraping page:", pageUrl, error);
            }
          }
          if (!combinedContent.trim()) {
            throw new Error("Failed to scrape any pages");
          }
          console.log("[Website Analysis] Total content length:", combinedContent.length);
          let existingData = null;
          if (appendMode) {
            const analysis = await storage.getWebsiteAnalysis(businessAccountId);
            if (analysis && analysis.analyzedContent) {
              try {
                existingData = JSON.parse(analysis.analyzedContent);
                console.log("[Website Analysis] Found existing data to merge with");
              } catch (error) {
                console.error("[Website Analysis] Error parsing existing data:", error);
              }
            }
          }
          let analyzedContent;
          if (existingData && appendMode) {
            analyzedContent = await this.mergeAnalysisData(existingData, combinedContent, openaiApiKey);
          } else {
            analyzedContent = await this.analyzeWithOpenAI(combinedContent, openaiApiKey);
          }
          await storage.upsertWebsiteAnalysis(businessAccountId, {
            websiteUrl: pageUrls[0],
            // Use the first URL as the main website URL
            status: "completed",
            analyzedContent: JSON.stringify(analyzedContent)
          });
          const uniquePages = Array.from(new Set(pageUrls.map((url) => url.toLowerCase().replace(/\/$/, ""))));
          for (const pageUrl of uniquePages) {
            try {
              const rawContent = pageContentMap.get(pageUrl);
              if (rawContent) {
                console.log("[Website Analysis] Processing content for:", pageUrl);
                const processedContent = await this.processContentToBulletPoints(
                  rawContent,
                  pageUrl,
                  openaiApiKey
                );
                await storage.createAnalyzedPage({
                  businessAccountId,
                  pageUrl,
                  extractedContent: processedContent
                });
                console.log("[Website Analysis] Saved analyzed page with processed content:", pageUrl);
              } else {
                await storage.createAnalyzedPage({
                  businessAccountId,
                  pageUrl,
                  extractedContent: null
                });
                console.log("[Website Analysis] Saved analyzed page without content:", pageUrl);
              }
            } catch (error) {
              console.error("[Website Analysis] Error saving analyzed page:", pageUrl, error);
            }
          }
          console.log(`[Website Analysis] Saved ${uniquePages.length} unique pages with processed content`);
          await storage.updateWebsiteAnalysisStatus(businessAccountId, "completed");
          console.log("[Website Analysis] Analysis completed successfully");
        } catch (error) {
          console.error("[Website Analysis] Error in performAnalysis:", error);
          throw error;
        }
      }
      /**
       * Merge existing analysis data with new website content using AI
       */
      async mergeAnalysisData(existingData, newContent, apiKey) {
        const openai = new OpenAI4({ apiKey });
        const systemPrompt = `You are an expert business analyst specializing in merging and updating business information. Your goal is to combine existing business data with new website content, ensuring no information is lost and new details are added.`;
        const userPrompt = `I have existing business information and new website content. Please merge them intelligently:

EXISTING BUSINESS DATA:
${JSON.stringify(existingData, null, 2)}

NEW WEBSITE CONTENT:
${newContent}

Your task:
1. Keep ALL existing information that is still valid
2. Add ANY new information from the new content
3. Update any information that appears to have changed
4. For arrays (products, services, features, etc.), COMBINE both old and new items, removing duplicates
5. For contact info, keep existing values but add new ones if found
6. For descriptions, expand them with new details if available

Return ONLY valid JSON with this exact structure:

{
  "businessName": "business name (use existing unless clearly different)",
  "businessDescription": "comprehensive description merging both sources",
  "mainProducts": ["ALL products from both old and new data - no duplicates"],
  "mainServices": ["ALL services from both old and new data - no duplicates"],
  "keyFeatures": ["ALL features from both old and new data - no duplicates"],
  "targetAudience": "merged and expanded target audience description",
  "uniqueSellingPoints": ["ALL USPs from both old and new data - no duplicates"],
  "contactInfo": {
    "email": "email (prefer existing, add new if found)",
    "phone": "phone (prefer existing, add new if found)",
    "address": "address (prefer existing, add new if found)"
  },
  "businessHours": "operating hours (prefer new if different, keep existing otherwise)",
  "pricingInfo": "merged pricing information from both sources",
  "additionalInfo": "ALL additional information from both sources combined"
}

CRITICAL: Do NOT remove any existing data. Only add to it and update when necessary.`;
        const completion = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          temperature: 0.3,
          response_format: { type: "json_object" }
        });
        const result = completion.choices[0].message.content;
        if (!result) {
          throw new Error("OpenAI returned empty response");
        }
        const parsedResult = JSON.parse(result);
        return parsedResult;
      }
      /**
       * Fetch raw HTML for a page (used for link extraction)
       */
      async fetchPageHtml(url) {
        const validatedUrl = await this.validateUrl(url);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1e4);
        try {
          const response = await fetch(validatedUrl.href, {
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; ChroneyBot/1.0; +https://portal.aichroney.com)"
            },
            signal: controller.signal,
            redirect: "manual"
          });
          clearTimeout(timeoutId);
          if (response.status >= 300 && response.status < 400) {
            throw new Error("Redirects not supported");
          }
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          const contentLength = response.headers.get("content-length");
          if (contentLength && parseInt(contentLength) > 5 * 1024 * 1024) {
            throw new Error("Content too large");
          }
          const html = await response.text();
          return html.substring(0, 5e5);
        } catch (error) {
          clearTimeout(timeoutId);
          throw error;
        }
      }
      /**
       * Check if an IP address is private/internal
       */
      isPrivateIP(ip) {
        const ipv4Pattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
        const ipv4Match = ip.match(ipv4Pattern);
        if (ipv4Match) {
          const [, a, b, c, d] = ipv4Match.map(Number);
          if (a > 255 || b > 255 || c > 255 || d > 255) {
            return true;
          }
          if (a === 0 || // 0.0.0.0/8 (current network)
          a === 10 || // 10.0.0.0/8 (private)
          a === 127 || // 127.0.0.0/8 (loopback)
          a === 172 && b >= 16 && b <= 31 || // 172.16.0.0/12 (private)
          a === 192 && b === 168 || // 192.168.0.0/16 (private)
          a === 169 && b === 254 || // 169.254.0.0/16 (link-local)
          a === 192 && b === 0 && c === 2 || // 192.0.2.0/24 (documentation)
          a === 198 && b === 51 && c === 100 || // 198.51.100.0/24 (documentation)
          a === 203 && b === 0 && c === 113 || // 203.0.113.0/24 (documentation)
          a >= 224) {
            return true;
          }
        }
        const ipLower = ip.toLowerCase();
        if (ipLower === "::1" || // loopback
        ipLower.startsWith("::ffff:") || // IPv4-mapped
        ipLower.startsWith("fe80:") || // link-local
        ipLower.startsWith("fc") || // unique local fc00::/7
        ipLower.startsWith("fd") || // unique local fd00::/8
        ipLower.startsWith("ff") || // multicast
        ipLower === "::") {
          return true;
        }
        return false;
      }
      /**
       * Validate URL and resolve DNS to prevent SSRF attacks
       */
      async validateUrl(url) {
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
          url = "https://" + url;
        }
        let parsedUrl;
        try {
          parsedUrl = new URL(url);
        } catch (error) {
          throw new Error("Invalid URL format");
        }
        if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
          throw new Error("Only HTTP and HTTPS protocols are allowed");
        }
        const hostname = parsedUrl.hostname.toLowerCase();
        if (hostname === "localhost") {
          throw new Error("Access to localhost is not allowed");
        }
        if (hostname.includes("metadata")) {
          throw new Error("Access to metadata endpoints is not allowed");
        }
        if (this.isPrivateIP(hostname) || hostname.includes(":")) {
          const cleanHost = hostname.replace(/^\[|\]$/g, "");
          if (this.isPrivateIP(cleanHost)) {
            throw new Error("Access to private IP addresses is not allowed");
          }
        }
        try {
          const addresses = await dns.resolve4(hostname).catch(() => []);
          const addresses6 = await dns.resolve6(hostname).catch(() => []);
          const allAddresses = [...addresses, ...addresses6];
          if (allAddresses.length === 0) {
            throw new Error("Unable to resolve hostname");
          }
          for (const addr of allAddresses) {
            if (this.isPrivateIP(addr)) {
              throw new Error("Domain resolves to a private IP address");
            }
          }
        } catch (error) {
          if (error instanceof Error) {
            if (error.message.includes("not allowed") || error.message.includes("private IP") || error.message.includes("Unable to resolve")) {
              throw error;
            }
          }
          throw new Error("Unable to resolve hostname. Please check the URL.");
        }
        return parsedUrl;
      }
      /**
       * Scrape website and return both content and HTML (for link discovery)
       * Only used for homepage to enable multi-page crawling
       */
      async scrapeWebsiteWithHtml(url) {
        const validatedUrl = await this.validateUrl(url);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15e3);
        try {
          const response = await fetch(validatedUrl.href, {
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; ChroneyBot/1.0; +https://portal.aichroney.com)"
            },
            signal: controller.signal,
            redirect: "manual"
          });
          clearTimeout(timeoutId);
          if (response.status >= 300 && response.status < 400) {
            throw new Error("Website redirects are not supported. Please provide the final URL.");
          }
          if (!response.ok) {
            throw new Error(`Failed to fetch website: HTTP ${response.status}`);
          }
          const contentType = response.headers.get("content-type");
          if (!contentType || !contentType.includes("text/html")) {
            throw new Error("Website did not return HTML content");
          }
          const MAX_SIZE = 5 * 1024 * 1024;
          const contentLength = response.headers.get("content-length");
          if (contentLength && parseInt(contentLength) > MAX_SIZE) {
            throw new Error("Website content is too large");
          }
          if (!response.body) {
            throw new Error("Response body is not available");
          }
          const reader = response.body.getReader();
          const chunks = [];
          let totalSize = 0;
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              totalSize += value.length;
              if (totalSize > MAX_SIZE) {
                throw new Error("Website content exceeded size limit during download");
              }
              chunks.push(value);
            }
          } finally {
            reader.releaseLock();
          }
          const allChunks = new Uint8Array(totalSize);
          let position = 0;
          for (const chunk of chunks) {
            allChunks.set(chunk, position);
            position += chunk.length;
          }
          const html = new TextDecoder("utf-8").decode(allChunks);
          const $ = cheerio.load(html);
          $("script, style, iframe, noscript").remove();
          const title = $("title").text() || "";
          const metaDescription = $('meta[name="description"]').attr("content") || "";
          const ogDescription = $('meta[property="og:description"]').attr("content") || "";
          let mainContent = "";
          const mainSelectors = ["main", "article", '[role="main"]', ".content", "#content", ".main", "#main"];
          for (const selector of mainSelectors) {
            const element = $(selector).first();
            if (element.length > 0) {
              mainContent = element.text();
              break;
            }
          }
          if (!mainContent || mainContent.length < 200) {
            const sections = $('section, [class*="section"], [class*="content"], [id*="content"]').map((_, el) => $(el).text().trim()).get().filter((text2) => text2.length > 50).join(" ");
            if (sections) mainContent = sections;
          }
          if (!mainContent || mainContent.length < 200) {
            mainContent = $("body").text();
          }
          const headerContent = $('header, .header, nav, .nav, [role="banner"], [role="navigation"]').text() || "";
          const footerContent = $('footer, .footer, [role="contentinfo"]').text() || "";
          const headings = $("h1, h2, h3, h4").map((_, el) => $(el).text().trim()).get().filter((h) => h.length > 0).join(" | ");
          const paragraphs = $("p").map((_, el) => $(el).text().trim()).get().filter((p) => p.length > 20).join(" ");
          const telLinks = $('a[href^="tel:"]').map((_, el) => {
            const href = $(el).attr("href") || "";
            const text2 = $(el).text().trim();
            return `Phone: ${href.replace("tel:", "")} (${text2})`;
          }).get().join(", ");
          const mailtoLinks = $('a[href^="mailto:"]').map((_, el) => {
            const href = $(el).attr("href") || "";
            const text2 = $(el).text().trim();
            return `Email: ${href.replace("mailto:", "")} (${text2})`;
          }).get().join(", ");
          const contactContent = $('[class*="contact"], [id*="contact"], .address, .phone, .email, [class*="phone"], [class*="email"]').map((_, el) => $(el).text().trim()).get().filter((text2) => text2.length > 0 && text2.length < 500).join(" ");
          const fullContent = `
        Title: ${title}
        Meta Description: ${metaDescription}
        OG Description: ${ogDescription}
        
        Headings: ${headings}
        
        Contact Links: ${telLinks || mailtoLinks ? `${telLinks} ${mailtoLinks}`.trim() : "None found"}
        
        Contact Sections: ${contactContent || "None found"}
        
        Header & Navigation:
        ${headerContent}
        
        Main Content:
        ${mainContent}
        
        Paragraphs:
        ${paragraphs}
        
        Footer:
        ${footerContent}
      `;
          const cleanedContent = fullContent.replace(/\s+/g, " ").trim().substring(0, 5e4);
          console.log("[Cheerio] Extracted content length:", cleanedContent.length);
          if (cleanedContent.length < 300) {
            throw new Error("This website appears to be JavaScript-heavy and cannot be analyzed. Website analysis works best with standard HTML sites. Please ensure your key business information is available in regular HTML pages.");
          }
          return { content: cleanedContent, html: html.substring(0, 5e5) };
        } catch (error) {
          clearTimeout(timeoutId);
          if (error instanceof Error) {
            if (error.name === "AbortError") {
              throw new Error("Website request timed out");
            }
            if (error.message.includes("not allowed") || error.message.includes("Invalid URL") || error.message.includes("JavaScript-heavy")) {
              throw error;
            }
          }
          throw new Error("Unable to access the website. Please check the URL and try again.");
        }
      }
      /**
       * Scrape website content using fetch and cheerio
       * Works with standard HTML websites
       */
      async scrapeWebsite(url) {
        const validatedUrl = await this.validateUrl(url);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15e3);
        try {
          const response = await fetch(validatedUrl.href, {
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; ChroneyBot/1.0; +https://portal.aichroney.com)"
            },
            signal: controller.signal,
            redirect: "manual"
            // Disable automatic redirects to prevent redirect-based SSRF bypass
          });
          clearTimeout(timeoutId);
          if (response.status >= 300 && response.status < 400) {
            throw new Error("Website redirects are not supported. Please provide the final URL.");
          }
          if (!response.ok) {
            throw new Error(`Failed to fetch website: HTTP ${response.status}`);
          }
          const contentType = response.headers.get("content-type");
          if (!contentType || !contentType.includes("text/html")) {
            throw new Error("Website did not return HTML content");
          }
          const MAX_SIZE = 5 * 1024 * 1024;
          const contentLength = response.headers.get("content-length");
          if (contentLength && parseInt(contentLength) > MAX_SIZE) {
            throw new Error("Website content is too large");
          }
          if (!response.body) {
            throw new Error("Response body is not available");
          }
          const reader = response.body.getReader();
          const chunks = [];
          let totalSize = 0;
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              totalSize += value.length;
              if (totalSize > MAX_SIZE) {
                throw new Error("Website content exceeded size limit during download");
              }
              chunks.push(value);
            }
          } finally {
            reader.releaseLock();
          }
          const allChunks = new Uint8Array(totalSize);
          let position = 0;
          for (const chunk of chunks) {
            allChunks.set(chunk, position);
            position += chunk.length;
          }
          const html = new TextDecoder("utf-8").decode(allChunks);
          const $ = cheerio.load(html);
          $("script, style, iframe, noscript").remove();
          const title = $("title").text() || "";
          const metaDescription = $('meta[name="description"]').attr("content") || "";
          const ogDescription = $('meta[property="og:description"]').attr("content") || "";
          let mainContent = "";
          const mainSelectors = ["main", "article", '[role="main"]', ".content", "#content", ".main", "#main", "body"];
          for (const selector of mainSelectors) {
            const element = $(selector).first();
            if (element.length > 0) {
              mainContent = element.text();
              break;
            }
          }
          const headerContent = $('header, .header, [role="banner"]').text() || "";
          const footerContent = $('footer, .footer, [role="contentinfo"]').text() || "";
          const contactPatterns = $('[class*="contact"], [id*="contact"], [class*="phone"], [class*="email"], [class*="address"]').text() || "";
          const aboutPatterns = $('[class*="about"], [id*="about"], [class*="mission"], [class*="story"]').text() || "";
          const productsPatterns = $('[class*="product"], [id*="product"], [class*="service"], [id*="service"]').text() || "";
          const headings = $("h1, h2, h3").map((_, el) => $(el).text().trim()).get().join(" | ");
          const fullContent = `
      Title: ${title}
      Meta Description: ${metaDescription}
      OG Description: ${ogDescription}
      
      Headings: ${headings}
      
      Header Section:
      ${headerContent}
      
      Main Content:
      ${mainContent}
      
      About/Mission Info:
      ${aboutPatterns}
      
      Products/Services Info:
      ${productsPatterns}
      
      Contact Information:
      ${contactPatterns}
      
      Footer Section:
      ${footerContent}
    `;
          const cleanedContent = fullContent.replace(/\s+/g, " ").trim().substring(0, 25e3);
          console.log("[Cheerio] Extracted content length:", cleanedContent.length);
          if (cleanedContent.length < 300) {
            throw new Error("This website appears to be JavaScript-heavy and cannot be analyzed. Website analysis works best with standard HTML sites. Please ensure your key business information is available in regular HTML pages.");
          }
          return cleanedContent;
        } catch (error) {
          clearTimeout(timeoutId);
          if (error instanceof Error) {
            if (error.name === "AbortError") {
              throw new Error("Website request timed out");
            }
            if (error.message.includes("not allowed") || error.message.includes("Invalid URL")) {
              throw error;
            }
          }
          throw new Error("Unable to access the website. Please check the URL and try again.");
        }
      }
      /**
       * Extract data with evidence using strict anti-hallucination prompts
       */
      async extractWithEvidence(content, apiKey) {
        const openai = new OpenAI4({ apiKey });
        const systemPrompt = `You are a precise data extractor. Extract business information that is clearly stated in the provided content.

CORE RULES:
1. Extract information that is stated or clearly evident in the content
2. NEVER invent data - if you don't see it, omit the field
3. For each extracted value, provide a supporting quote from the content as evidence
4. NEVER use fake placeholder data (avoid "123-456-7890", "info@example.com", "123 Main Street", etc.)
5. When in doubt, omit the field rather than guessing

EVIDENCE GUIDELINES:
- Provide the relevant text snippet that supports each extraction
- Evidence should be recognizable quotes from the source
- Short evidence is fine if it clearly supports the value

CONFIDENCE LEVELS:
- high: Data is explicitly stated with clear evidence
- medium: Data is reasonably clear from the content
- If you're uncertain or evidence is weak, omit the field`;
        const userPrompt = `Extract business information from the content below. Extract data that is clearly present in the content, and provide supporting evidence.

CONTENT TO ANALYZE:
${content}

RETURN JSON WITH THIS STRUCTURE:
{
  "businessName": { "value": "company name", "evidence": "supporting quote", "confidence": "high" },
  "businessDescription": { "value": "what they do", "evidence": "relevant text", "confidence": "high/medium" },
  "mainProducts": [
    { "value": "Product Name", "evidence": "text mentioning it", "confidence": "high" }
  ],
  "mainServices": [
    { "value": "Service Name", "evidence": "supporting text", "confidence": "high" }
  ],
  "keyFeatures": [
    { "value": "Feature/Benefit/Award", "evidence": "supporting text", "confidence": "high" }
  ],
  "targetAudience": { "value": "who they serve", "evidence": "relevant text", "confidence": "high/medium" },
  "uniqueSellingPoints": [
    { "value": "What makes them unique", "evidence": "supporting text", "confidence": "high" }
  ],
  "contactInfo": {
    "email": { "value": "email if found", "evidence": "text showing it", "confidence": "high" },
    "phone": { "value": "phone if found", "evidence": "text showing it", "confidence": "high" },
    "address": { "value": "address if found", "evidence": "text showing it", "confidence": "high" }
  },
  "businessHours": { "value": "hours if stated", "evidence": "supporting text", "confidence": "high" },
  "pricingInfo": { "value": "pricing if stated", "evidence": "supporting text", "confidence": "high" },
  "additionalInfo": { "value": "other relevant info", "evidence": "supporting text", "confidence": "medium" }
}

IMPORTANT RULES:
1. OMIT fields entirely if data is not found in the content
2. Extract all products, services, and features you find - be thorough
3. For contact info: extract real emails/phones/addresses you see - NEVER make them up
4. Provide evidence snippets from the content for each field
5. Use confidence "high" when certain, "medium" when reasonably sure
6. DO NOT invent placeholder data like "123-456-7890" or "info@example.com"`;
        const completion = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          temperature: 0,
          top_p: 0.1,
          response_format: { type: "json_object" }
        });
        const result = completion.choices[0].message.content;
        if (!result) {
          throw new Error("OpenAI returned empty response");
        }
        console.log("[Website Analysis] Raw extraction result preview:", result.substring(0, 500));
        const parsedResult = JSON.parse(result);
        return parsedResult;
      }
      /**
       * Convert evidence-backed extraction to final format with validation
       */
      convertAndValidate(extracted, sourceContent) {
        const result = {
          businessName: "unknown",
          businessDescription: "unknown",
          mainProducts: [],
          mainServices: [],
          keyFeatures: [],
          targetAudience: "unknown",
          uniqueSellingPoints: [],
          contactInfo: {},
          additionalInfo: "unknown"
        };
        if (extracted.businessName && extracted.businessName.confidence !== "low") {
          if (this.verifyEvidence(extracted.businessName.evidence, sourceContent)) {
            result.businessName = extracted.businessName.value;
          } else {
            console.warn("[Validation] Business name evidence not found in source");
          }
        }
        if (extracted.businessDescription && extracted.businessDescription.confidence !== "low") {
          if (this.verifyEvidence(extracted.businessDescription.evidence, sourceContent)) {
            result.businessDescription = extracted.businessDescription.value;
          }
        }
        if (extracted.mainProducts && Array.isArray(extracted.mainProducts)) {
          result.mainProducts = extracted.mainProducts.filter((item) => item.confidence !== "low" && this.verifyEvidence(item.evidence, sourceContent)).map((item) => item.value);
        }
        if (extracted.mainServices && Array.isArray(extracted.mainServices)) {
          result.mainServices = extracted.mainServices.filter((item) => item.confidence !== "low" && this.verifyEvidence(item.evidence, sourceContent)).map((item) => item.value);
        }
        if (extracted.keyFeatures && Array.isArray(extracted.keyFeatures)) {
          result.keyFeatures = extracted.keyFeatures.filter((item) => item.confidence !== "low" && this.verifyEvidence(item.evidence, sourceContent)).map((item) => item.value);
        }
        if (extracted.targetAudience && extracted.targetAudience.confidence !== "low") {
          if (this.verifyEvidence(extracted.targetAudience.evidence, sourceContent)) {
            result.targetAudience = extracted.targetAudience.value;
          }
        }
        if (extracted.uniqueSellingPoints && Array.isArray(extracted.uniqueSellingPoints)) {
          result.uniqueSellingPoints = extracted.uniqueSellingPoints.filter((item) => item.confidence !== "low" && this.verifyEvidence(item.evidence, sourceContent)).map((item) => item.value);
        }
        if (extracted.contactInfo?.email && extracted.contactInfo.email.confidence !== "low") {
          const email = extracted.contactInfo.email.value;
          if (this.verifyEvidence(extracted.contactInfo.email.evidence, sourceContent) && !this.isSuspiciousData(email, "email")) {
            result.contactInfo.email = email;
          } else {
            console.warn("[Validation] Email failed validation:", email);
          }
        }
        if (extracted.contactInfo?.phone && extracted.contactInfo.phone.confidence !== "low") {
          const phone = extracted.contactInfo.phone.value;
          if (this.verifyEvidence(extracted.contactInfo.phone.evidence, sourceContent) && !this.isSuspiciousData(phone, "phone")) {
            result.contactInfo.phone = phone;
          } else {
            console.warn("[Validation] Phone failed validation:", phone);
          }
        }
        if (extracted.contactInfo?.address && extracted.contactInfo.address.confidence !== "low") {
          const address = extracted.contactInfo.address.value;
          if (this.verifyEvidence(extracted.contactInfo.address.evidence, sourceContent) && !this.isSuspiciousData(address, "address")) {
            result.contactInfo.address = address;
          } else {
            console.warn("[Validation] Address failed validation:", address);
          }
        }
        if (extracted.businessHours && extracted.businessHours.confidence !== "low") {
          if (this.verifyEvidence(extracted.businessHours.evidence, sourceContent)) {
            result.businessHours = extracted.businessHours.value;
          }
        }
        if (extracted.pricingInfo && extracted.pricingInfo.confidence !== "low") {
          if (this.verifyEvidence(extracted.pricingInfo.evidence, sourceContent)) {
            result.pricingInfo = extracted.pricingInfo.value;
          }
        }
        if (extracted.additionalInfo && extracted.additionalInfo.confidence !== "low") {
          if (this.verifyEvidence(extracted.additionalInfo.evidence, sourceContent)) {
            result.additionalInfo = extracted.additionalInfo.value;
          }
        }
        console.log("[Validation] Conversion complete. Products:", result.mainProducts.length, "Services:", result.mainServices.length);
        return result;
      }
      /**
       * Main analysis method with evidence-backed extraction and validation
       */
      async analyzeWithOpenAI(content, apiKey) {
        const extracted = await this.extractWithEvidence(content, apiKey);
        const validated = this.convertAndValidate(extracted, content);
        return validated;
      }
      /**
       * Get the analyzed content for a business account
       */
      async getAnalyzedContent(businessAccountId) {
        const analysis = await storage.getWebsiteAnalysis(businessAccountId);
        if (!analysis || !analysis.analyzedContent) {
          return null;
        }
        return JSON.parse(analysis.analyzedContent);
      }
    };
    websiteAnalysisService = new WebsiteAnalysisService();
  }
});

// shared/dto/auth.ts
var auth_exports = {};
__export(auth_exports, {
  toMeResponseDto: () => toMeResponseDto
});
function toMeResponseDto(user, businessAccount) {
  if (businessAccount) {
    return {
      ...user,
      businessAccount: {
        id: businessAccount.id,
        name: businessAccount.name,
        status: businessAccount.status,
        shopifyEnabled: businessAccount.shopifyEnabled,
        appointmentsEnabled: businessAccount.appointmentsEnabled,
        voiceModeEnabled: businessAccount.voiceModeEnabled
      }
    };
  }
  return {
    ...user,
    businessAccount: null
  };
}
var init_auth = __esm({
  "shared/dto/auth.ts"() {
    "use strict";
  }
});

// shared/dto/businessAccount.ts
var businessAccount_exports = {};
__export(businessAccount_exports, {
  fromBusinessAccountDto: () => fromBusinessAccountDto,
  toBusinessAccountDto: () => toBusinessAccountDto
});
function toBusinessAccountDto(account) {
  return {
    ...account,
    shopifyEnabled: account.shopifyEnabled === "true",
    appointmentsEnabled: account.appointmentsEnabled === "true",
    voiceModeEnabled: account.voiceModeEnabled === "true"
  };
}
function fromBusinessAccountDto(dto) {
  return {
    ...dto,
    shopifyEnabled: dto.shopifyEnabled ? "true" : "false",
    appointmentsEnabled: dto.appointmentsEnabled ? "true" : "false",
    voiceModeEnabled: dto.voiceModeEnabled ? "true" : "false"
  };
}
var init_businessAccount = __esm({
  "shared/dto/businessAccount.ts"() {
    "use strict";
  }
});

// server/services/encryptionService.ts
var encryptionService_exports = {};
__export(encryptionService_exports, {
  decrypt: () => decrypt,
  decryptJSON: () => decryptJSON,
  encrypt: () => encrypt,
  encryptJSON: () => encryptJSON,
  generateToken: () => generateToken,
  hash: () => hash
});
import crypto2 from "crypto";
function getEncryptionKey() {
  const key = process.env.ENCRYPTION_KEY;
  if (!key) {
    throw new Error(
      "[Encryption] CRITICAL: ENCRYPTION_KEY environment variable is not set. This is REQUIRED for secure credential storage. Please set a strong encryption key (min 32 characters) in Replit Secrets."
    );
  }
  if (key.length < 32) {
    throw new Error(
      `[Encryption] CRITICAL: ENCRYPTION_KEY must be at least 32 characters long for security. Current length: ${key.length}`
    );
  }
  return crypto2.scryptSync(key, "salt", 32);
}
function encrypt(plaintext) {
  try {
    const key = getEncryptionKey();
    const iv = crypto2.randomBytes(IV_LENGTH);
    const cipher = crypto2.createCipheriv(ALGORITHM, key, iv);
    let encrypted = cipher.update(plaintext, "utf8", "hex");
    encrypted += cipher.final("hex");
    const authTag = cipher.getAuthTag();
    return `${iv.toString("hex")}:${authTag.toString("hex")}:${encrypted}`;
  } catch (error) {
    console.error("[Encryption] Error encrypting data:", error);
    throw new Error("Encryption failed");
  }
}
function decrypt(encryptedData) {
  try {
    const key = getEncryptionKey();
    const parts = encryptedData.split(":");
    if (parts.length !== 3) {
      throw new Error("Invalid encrypted data format");
    }
    const iv = Buffer.from(parts[0], "hex");
    const authTag = Buffer.from(parts[1], "hex");
    const encrypted = parts[2];
    const decipher = crypto2.createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(authTag);
    let decrypted = decipher.update(encrypted, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  } catch (error) {
    console.error("[Encryption] Error decrypting data:", error);
    throw new Error("Decryption failed");
  }
}
function encryptJSON(data) {
  return encrypt(JSON.stringify(data));
}
function decryptJSON(encryptedData) {
  return JSON.parse(decrypt(encryptedData));
}
function hash(value) {
  return crypto2.createHash("sha256").update(value).digest("hex");
}
function generateToken(length = 32) {
  return crypto2.randomBytes(length).toString("hex");
}
var ALGORITHM, IV_LENGTH;
var init_encryptionService = __esm({
  "server/services/encryptionService.ts"() {
    "use strict";
    ALGORITHM = "aes-256-gcm";
    IV_LENGTH = 16;
  }
});

// server/services/leadsquaredService.ts
var leadsquaredService_exports = {};
__export(leadsquaredService_exports, {
  LeadSquaredService: () => LeadSquaredService,
  createLeadSquaredService: () => createLeadSquaredService
});
async function createLeadSquaredService(config) {
  return new LeadSquaredService(config);
}
var LeadSquaredService;
var init_leadsquaredService = __esm({
  "server/services/leadsquaredService.ts"() {
    "use strict";
    LeadSquaredService = class {
      config;
      baseUrl;
      constructor(config) {
        this.config = config;
        this.baseUrl = this.getBaseUrl();
      }
      getBaseUrl() {
        if (this.config.region === "india") {
          return "https://api-in21.leadsquared.com";
        } else if (this.config.region === "us") {
          return "https://api-us.leadsquared.com";
        } else if (this.config.customHost) {
          return this.config.customHost;
        }
        return "https://api.leadsquared.com";
      }
      async testConnection() {
        try {
          const url = `${this.baseUrl}/v2/Authentication.svc/UserByAccessKey.Get?accessKey=${this.config.accessKey}&secretKey=${this.config.secretKey}`;
          const response = await fetch(url, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-cache"
            }
          });
          if (!response.ok) {
            return {
              success: false,
              message: `Connection failed: ${response.status} ${response.statusText}`
            };
          }
          const data = await response.json();
          if (data.Status === "Success" || data.UserDetails) {
            return {
              success: true,
              message: "Connected successfully to LeadSquared",
              userDetails: data.UserDetails
            };
          } else {
            return {
              success: false,
              message: data.ExceptionMessage || "Invalid credentials"
            };
          }
        } catch (error) {
          console.error("[LeadSquared] Connection test failed:", error);
          return {
            success: false,
            message: error.message || "Failed to connect to LeadSquared"
          };
        }
      }
      async createLead(leadData) {
        try {
          const url = `${this.baseUrl}/v2/LeadManagement.svc/Lead.Capture?accessKey=${this.config.accessKey}&secretKey=${this.config.secretKey}`;
          const response = await fetch(url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-cache"
            },
            body: JSON.stringify([leadData])
          });
          if (!response.ok) {
            return {
              success: false,
              message: `Failed to create lead: ${response.status} ${response.statusText}`
            };
          }
          const data = await response.json();
          if (data.Status === "Success" && data.Message?.Id) {
            return {
              success: true,
              leadId: data.Message.Id,
              message: "Lead created successfully in LeadSquared"
            };
          } else {
            return {
              success: false,
              message: data.ExceptionMessage || "Failed to create lead"
            };
          }
        } catch (error) {
          console.error("[LeadSquared] Create lead failed:", error);
          return {
            success: false,
            message: error.message || "Failed to push lead to LeadSquared"
          };
        }
      }
      async updateLead(leadId, leadData) {
        try {
          const url = `${this.baseUrl}/v2/LeadManagement.svc/Lead.Update?accessKey=${this.config.accessKey}&secretKey=${this.config.secretKey}&leadId=${leadId}`;
          const response = await fetch(url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-cache"
            },
            body: JSON.stringify(leadData)
          });
          if (!response.ok) {
            return {
              success: false,
              message: `Failed to update lead: ${response.status} ${response.statusText}`
            };
          }
          const data = await response.json();
          if (data.Status === "Success") {
            return {
              success: true,
              message: "Lead updated successfully in LeadSquared"
            };
          } else {
            return {
              success: false,
              message: data.ExceptionMessage || "Failed to update lead"
            };
          }
        } catch (error) {
          console.error("[LeadSquared] Update lead failed:", error);
          return {
            success: false,
            message: error.message || "Failed to update lead in LeadSquared"
          };
        }
      }
    };
  }
});

// server/services/instructionAnalyzer.ts
var instructionAnalyzer_exports = {};
__export(instructionAnalyzer_exports, {
  InstructionAnalyzer: () => InstructionAnalyzer
});
import OpenAI7 from "openai";
var InstructionAnalyzer;
var init_instructionAnalyzer = __esm({
  "server/services/instructionAnalyzer.ts"() {
    "use strict";
    InstructionAnalyzer = class {
      openai;
      constructor(apiKey) {
        this.openai = new OpenAI7({
          apiKey
        });
      }
      async analyzeInstructions(instructions) {
        if (instructions.length === 0) {
          return {
            conflicts: [],
            bestPractices: [],
            refinements: [],
            qualityScore: 100,
            summary: "No instructions to analyze."
          };
        }
        const prompt = this.buildAnalysisPrompt(instructions);
        try {
          const response = await this.openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
              {
                role: "system",
                content: "You are an expert AI chatbot trainer who analyzes training instructions to detect conflicts, UX issues, and suggest improvements. You focus on making chatbots feel natural, context-aware, and user-friendly. Be consistent and deterministic in your analysis."
              },
              {
                role: "user",
                content: prompt
              }
            ],
            response_format: { type: "json_object" },
            temperature: 0
          });
          const result = JSON.parse(response.choices[0].message.content || "{}");
          return this.validateAndTransformResult(result, instructions);
        } catch (error) {
          console.error("[InstructionAnalyzer] Analysis failed:", error);
          throw new Error("Failed to analyze instructions");
        }
      }
      buildAnalysisPrompt(instructions) {
        const instructionList = instructions.map((inst, idx) => `[ID: ${inst.id}] Instruction ${idx + 1}: ${inst.text}`).join("\n\n");
        return `Analyze the following chatbot training instructions and provide a comprehensive analysis.

TRAINING INSTRUCTIONS:
${instructionList}

Your task is to:

1. **Detect Conflicts**: Identify instructions that contradict each other, create rigid sequences that ignore user context, or cause repeated questions.
   - Look for: "BEFORE answering", "THEN ask", "mandatory", "always", "never" that create inflexible flows
   - Detect: Instructions that don't allow context extraction from user messages
   - Flag: Rules that force AI to ask for info already mentioned

2. **Skip Best Practices Suggestions**: 
   DO NOT suggest any best practices to add. Core conversation best practices (checking history, extracting contact info, acknowledging shared information, flexible collection, context awareness) are now built into Chroney's system prompt and always followed automatically.
   
   ALWAYS return an empty bestPractices array: []

3. **Provide Refinement Suggestions**: Rewrite problematic instructions to be context-aware:
   - Change "collect X BEFORE answering" \u2192 "ensure X is collected"
   - Change "THEN ask Y" \u2192 "if Y is not known, ask for Y"
   - Add context checks: "Check conversation history first"
   - ONLY suggest refinements for instructions that have actual problems

4. **Calculate Quality Score (0-100)** - Be objective and achievable:
   - Start at 100 points
   - Deduct for ONLY actual issues found:
     * High severity conflict: \u221220 points each
     * Medium severity conflict: \u221210 points each
     * Low severity conflict: \u22125 points each
   - If NO conflicts are found, score MUST be 90-100
   - A score of 100 means: zero conflicts detected, no rigid sequences, well-written instructions
   - DO NOT invent minor issues just to lower the score
   - If instructions are well-written and context-aware, acknowledge it with a high score

5. **Write a Summary**: 2-3 sentence overview focusing on what was found (or that everything looks good)

Return your analysis in this exact JSON format:
{
  "conflicts": [
    {
      "instructionIds": ["id1", "id2"],
      "severity": "high" | "medium" | "low",
      "type": "rigid_sequence" | "repeated_questions" | "context_ignorance" | "contradictory" | "ux_harm",
      "description": "Clear explanation of the conflict",
      "suggestedFix": "How to resolve this conflict"
    }
  ],
  "bestPractices": [
    {
      "id": "bp_1",
      "text": "The exact rule text to add",
      "reason": "Why this rule is needed",
      "autoAdd": true
    }
  ],
  "refinements": [
    {
      "instructionId": "id1",
      "originalText": "Original instruction text",
      "refinedText": "Improved, context-aware version",
      "reason": "Why this refinement improves UX",
      "confidence": 0.95
    }
  ],
  "qualityScore": 75,
  "summary": "Brief 2-3 sentence overview"
}

CRITICAL RULES TO FOLLOW:
1. **Always Return Empty Best Practices**: Core conversation best practices are now built into Chroney's system. ALWAYS return bestPractices: []
2. **Refinements Only for Problems**: Don't suggest refinements for instructions that are already well-written
3. **Honest Scoring**: If no conflicts are found, score should be 90-100
4. **100% is Achievable**: A perfect score (100) means zero conflicts detected and well-written instructions
5. **Don't Invent Issues**: Be honest about quality - focus only on real conflicts and problems`;
      }
      validateAndTransformResult(result, instructions) {
        const validated = {
          conflicts: Array.isArray(result.conflicts) ? result.conflicts : [],
          bestPractices: [],
          // ALWAYS empty - best practices are now built into Chroney's system prompt
          refinements: Array.isArray(result.refinements) ? result.refinements : [],
          qualityScore: typeof result.qualityScore === "number" ? Math.max(0, Math.min(100, result.qualityScore)) : 50,
          summary: typeof result.summary === "string" ? result.summary : "Analysis completed."
        };
        const validIds = new Set(instructions.map((i) => i.id));
        validated.conflicts = validated.conflicts.filter(
          (c) => Array.isArray(c.instructionIds) && c.instructionIds.some((id) => validIds.has(id))
        );
        validated.refinements = validated.refinements.filter(
          (r) => validIds.has(r.instructionId)
        );
        return validated;
      }
      // Get predefined best practices based on instruction patterns
      getBestPracticeLibrary() {
        return [
          {
            id: "bp_no_repeat",
            text: "Before asking for any information (name, mobile, email), always check the conversation history first. If the user has already mentioned it in any previous message, use that information instead of asking again. Never ask repeated questions.",
            reason: "Prevents frustrating repeated questions that damage user experience",
            autoAdd: true
          },
          {
            id: "bp_proactive_extract",
            text: `When users mention their name, phone number, or email anywhere in their message (e.g., "Hi, I'm John, tell me about courses"), extract and remember this information immediately. Don't ask for it again later.`,
            reason: "Enables natural conversation flow by recognizing proactively shared information",
            autoAdd: true
          },
          {
            id: "bp_acknowledge_context",
            text: 'When collecting information, acknowledge what the user has already shared before asking for missing details. Example: "Thanks for sharing your number, [Name]. May I also have your email?" instead of asking all questions from scratch.',
            reason: "Shows the AI is listening and creates a more human-like conversation",
            autoAdd: false
          },
          {
            id: "bp_flexible_sequence",
            text: "Collect required information in a flexible order based on what the user provides. If they volunteer information out of sequence, accept it and move forward. Don't force a rigid question order.",
            reason: "Allows users to communicate naturally instead of following a script",
            autoAdd: false
          }
        ];
      }
    };
  }
});

// server/services/shopifyService.ts
var shopifyService_exports = {};
__export(shopifyService_exports, {
  ShopifyService: () => ShopifyService
});
var ShopifyService;
var init_shopifyService = __esm({
  "server/services/shopifyService.ts"() {
    "use strict";
    ShopifyService = class {
      storeUrl;
      accessToken;
      constructor(storeUrl, accessToken) {
        this.storeUrl = storeUrl;
        this.accessToken = accessToken;
      }
      async sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
      }
      async makeGraphQLRequest(query, variables, retryCount = 0) {
        const maxRetries = 3;
        const baseDelay = 1e3;
        try {
          const response = await fetch(
            `https://${this.storeUrl}/admin/api/2025-10/graphql.json`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-Shopify-Access-Token": this.accessToken
              },
              body: JSON.stringify({ query, variables })
            }
          );
          if (response.status === 429) {
            if (retryCount >= maxRetries) {
              throw new Error("Rate limit exceeded - max retries reached");
            }
            const retryAfter = parseInt(response.headers.get("Retry-After") || "2", 10);
            const delay = Math.max(retryAfter * 1e3, baseDelay * Math.pow(2, retryCount));
            console.log(`[Shopify] Rate limited, retrying after ${delay}ms (attempt ${retryCount + 1}/${maxRetries})`);
            await this.sleep(delay);
            return this.makeGraphQLRequest(query, variables, retryCount + 1);
          }
          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Shopify API error: ${response.status} - ${errorText}`);
          }
          const result = await response.json();
          if (result.errors && result.errors.length > 0) {
            const errorMessages = result.errors.map((e) => e.message).join(", ");
            const isFatalError = result.errors.some(
              (e) => e.message.includes("throttled") || e.message.includes("access denied") || e.message.includes("invalid")
            );
            if (isFatalError || !result.data) {
              throw new Error(`Shopify GraphQL errors: ${errorMessages}`);
            }
            console.log(`[Shopify] Non-fatal GraphQL warnings: ${errorMessages}`);
          }
          if (!result.data) {
            throw new Error("Invalid response from Shopify API - no data field");
          }
          if (result.extensions?.cost?.throttleStatus) {
            const throttle = result.extensions.cost.throttleStatus;
            const availablePercentage = throttle.currentlyAvailable / throttle.maximumAvailable * 100;
            if (availablePercentage < 25) {
              const pointsNeeded = throttle.maximumAvailable * 0.4 - throttle.currentlyAvailable;
              const waitTime = Math.ceil(pointsNeeded / throttle.restoreRate * 1e3);
              console.log(`[Shopify] Throttle status low (${availablePercentage.toFixed(1)}%), waiting ${waitTime}ms for budget to restore`);
              await this.sleep(Math.min(waitTime, 5e3));
            }
          }
          return result;
        } catch (error) {
          if (retryCount < maxRetries && error.message.includes("ECONNRESET")) {
            const delay = baseDelay * Math.pow(2, retryCount);
            console.log(`[Shopify] Connection error, retrying after ${delay}ms`);
            await this.sleep(delay);
            return this.makeGraphQLRequest(query, variables, retryCount + 1);
          }
          throw error;
        }
      }
      async fetchProducts(pageSize = 250) {
        const allProducts = [];
        let hasNextPage = true;
        let cursor = null;
        let pageCount = 0;
        while (hasNextPage) {
          pageCount++;
          console.log(`[Shopify] Fetching page ${pageCount}${cursor ? ` (cursor: ${cursor.substring(0, 20)}...)` : ""}`);
          const query = `
        query GetProducts($first: Int!, $after: String) {
          products(first: $first, after: $after) {
            edges {
              node {
                id
                title
                description
                variants(first: 1) {
                  edges {
                    node {
                      id
                      price
                    }
                  }
                }
                images(first: 1) {
                  edges {
                    node {
                      src
                    }
                  }
                }
              }
              cursor
            }
            pageInfo {
              hasNextPage
              endCursor
            }
          }
        }
      `;
          const variables = { first: pageSize };
          if (cursor) {
            variables.after = cursor;
          }
          const result = await this.makeGraphQLRequest(query, variables);
          if (!result.data.products) {
            throw new Error("Invalid products response from Shopify API");
          }
          const products3 = result.data.products.edges.map((edge) => {
            const product = edge.node;
            const firstVariant = product.variants.edges[0]?.node;
            const firstImage = product.images.edges[0]?.node;
            return {
              shopifyId: product.id,
              name: product.title,
              description: product.description || "",
              price: firstVariant?.price || null,
              imageUrl: firstImage?.src || null
            };
          });
          allProducts.push(...products3);
          hasNextPage = result.data.products.pageInfo.hasNextPage;
          cursor = result.data.products.pageInfo.endCursor;
          console.log(`[Shopify] Fetched ${products3.length} products (total: ${allProducts.length})`);
          if (hasNextPage) {
            await this.sleep(500);
          }
        }
        console.log(`[Shopify] Completed fetching all products: ${allProducts.length} total across ${pageCount} pages`);
        return allProducts;
      }
      async testConnection() {
        try {
          const query = `
        query {
          shop {
            name
          }
        }
      `;
          console.log(`[Shopify] Testing connection to: https://${this.storeUrl}/admin/api/2025-10/graphql.json`);
          console.log(`[Shopify] Access token length: ${this.accessToken?.length || 0}`);
          console.log(`[Shopify] Access token starts with: ${this.accessToken?.substring(0, 6)}...`);
          const response = await fetch(
            `https://${this.storeUrl}/admin/api/2025-10/graphql.json`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-Shopify-Access-Token": this.accessToken
              },
              body: JSON.stringify({ query })
            }
          );
          console.log(`[Shopify] Connection test response status: ${response.status}`);
          if (!response.ok) {
            const errorText = await response.text();
            console.error(`[Shopify] Connection test failed - Status ${response.status}:`, errorText);
            if (response.status === 401) {
              console.error("[Shopify] Authentication failed. Please verify:");
              console.error('  1. Your access token is correct and starts with "shpat_"');
              console.error('  2. The custom app has "read_products" permission enabled');
              console.error("  3. The app is installed in your Shopify store");
            }
            return false;
          }
          const result = await response.json();
          if (result.errors && result.errors.length > 0) {
            console.error("[Shopify] Connection test GraphQL errors:", JSON.stringify(result.errors, null, 2));
            return false;
          }
          if (result.data?.shop?.name) {
            console.log(`[Shopify] Connection test successful - Connected to shop: ${result.data.shop.name}`);
            return true;
          }
          console.error("[Shopify] Connection test failed - Unexpected response format:", JSON.stringify(result, null, 2));
          return false;
        } catch (error) {
          console.error("[Shopify] Connection test exception:", error.message, error.stack);
          return false;
        }
      }
    };
  }
});

// server/services/shopifySyncScheduler.ts
var shopifySyncScheduler_exports = {};
__export(shopifySyncScheduler_exports, {
  ShopifySyncScheduler: () => ShopifySyncScheduler,
  shopifySyncScheduler: () => shopifySyncScheduler
});
var ShopifySyncScheduler, shopifySyncScheduler;
var init_shopifySyncScheduler = __esm({
  "server/services/shopifySyncScheduler.ts"() {
    "use strict";
    init_storage();
    init_shopifyService();
    ShopifySyncScheduler = class {
      intervalId = null;
      isRunning = false;
      start() {
        if (this.isRunning) {
          console.log("[Shopify Sync] Scheduler already running");
          return;
        }
        this.isRunning = true;
        console.log("[Shopify Sync] Starting background sync scheduler");
        const checkInterval = 5 * 60 * 1e3;
        this.intervalId = setInterval(async () => {
          await this.runSyncCheck();
        }, checkInterval);
        this.runSyncCheck();
      }
      stop() {
        if (this.intervalId) {
          clearInterval(this.intervalId);
          this.intervalId = null;
        }
        this.isRunning = false;
        console.log("[Shopify Sync] Background sync scheduler stopped");
      }
      async runSyncCheck() {
        try {
          console.log("[Shopify Sync] Checking for accounts that need syncing...");
          const accountsNeedingSync = await storage.getAccountsNeedingShopifySync();
          if (accountsNeedingSync.length === 0) {
            console.log("[Shopify Sync] No accounts need syncing at this time");
            return;
          }
          console.log(`[Shopify Sync] Found ${accountsNeedingSync.length} account(s) needing sync`);
          for (const account of accountsNeedingSync) {
            await this.syncAccount(account.id);
            await this.sleep(2e3);
          }
        } catch (error) {
          console.error("[Shopify Sync] Error during sync check:", error.message);
        }
      }
      async syncAccount(businessAccountId) {
        try {
          console.log(`[Shopify Sync] Starting sync for account: ${businessAccountId}`);
          const currentSettings = await storage.getShopifyAutoSyncSettings(businessAccountId);
          if (currentSettings.syncStatus === "syncing") {
            console.log(`[Shopify Sync] Account ${businessAccountId} is already syncing, skipping`);
            return;
          }
          await storage.updateShopifySyncStatus(businessAccountId, "syncing");
          const credentials = await storage.getShopifyCredentials(businessAccountId);
          if (!credentials.storeUrl || !credentials.accessToken) {
            console.log(`[Shopify Sync] Account ${businessAccountId} has no Shopify credentials configured, skipping`);
            await storage.updateShopifySyncStatus(businessAccountId, "idle");
            return;
          }
          const shopifyService = new ShopifyService(credentials.storeUrl, credentials.accessToken);
          const isConnected = await shopifyService.testConnection();
          if (!isConnected) {
            console.error(`[Shopify Sync] Failed to connect to Shopify for account ${businessAccountId}`);
            await storage.updateShopifySyncStatus(businessAccountId, "failed");
            return;
          }
          const shopifyProducts = await shopifyService.fetchProducts(250);
          console.log(`[Shopify Sync] Fetched ${shopifyProducts.length} products for account ${businessAccountId}`);
          const existingProducts = await storage.getAllProducts(businessAccountId);
          const existingProductsMap = new Map(
            existingProducts.filter((p) => p.shopifyProductId).map((p) => [p.shopifyProductId, p])
          );
          console.log(`[Shopify Sync] Loaded ${existingProducts.length} existing products (${existingProductsMap.size} from Shopify) from database`);
          let importedCount = 0;
          let updatedCount = 0;
          for (const shopifyProduct of shopifyProducts) {
            try {
              const existing = existingProductsMap.get(shopifyProduct.shopifyId);
              if (existing) {
                await storage.updateProduct(existing.id, businessAccountId, {
                  name: shopifyProduct.name,
                  description: shopifyProduct.description,
                  price: shopifyProduct.price || void 0,
                  imageUrl: shopifyProduct.imageUrl || void 0,
                  shopifyLastSyncedAt: /* @__PURE__ */ new Date()
                });
                updatedCount++;
              } else {
                await storage.createProduct({
                  businessAccountId,
                  name: shopifyProduct.name,
                  description: shopifyProduct.description,
                  price: shopifyProduct.price || void 0,
                  imageUrl: shopifyProduct.imageUrl || void 0,
                  source: "shopify",
                  shopifyProductId: shopifyProduct.shopifyId,
                  shopifyLastSyncedAt: /* @__PURE__ */ new Date(),
                  isEditable: "false"
                });
                importedCount++;
              }
            } catch (productError) {
              console.error("[Shopify Sync] Failed to sync product:", productError);
            }
          }
          await storage.updateShopifySyncStatus(businessAccountId, "completed");
          await storage.updateShopifyLastSyncedAt(businessAccountId);
          console.log(`[Shopify Sync] Completed sync for account ${businessAccountId}: ${importedCount} new, ${updatedCount} updated`);
        } catch (error) {
          console.error(`[Shopify Sync] Error syncing account ${businessAccountId}:`, error.message);
          await storage.updateShopifySyncStatus(businessAccountId, "failed");
        }
      }
      async syncNow(businessAccountId) {
        try {
          console.log(`[Shopify Sync] Manual sync requested for account: ${businessAccountId}`);
          const currentSettings = await storage.getShopifyAutoSyncSettings(businessAccountId);
          if (currentSettings.syncStatus === "syncing") {
            return {
              success: false,
              message: "A sync is already in progress. Please wait for it to complete."
            };
          }
          await storage.updateShopifySyncStatus(businessAccountId, "syncing");
          const credentials = await storage.getShopifyCredentials(businessAccountId);
          if (!credentials.storeUrl || !credentials.accessToken) {
            await storage.updateShopifySyncStatus(businessAccountId, "idle");
            return {
              success: false,
              message: "Shopify credentials not configured"
            };
          }
          const shopifyService = new ShopifyService(credentials.storeUrl, credentials.accessToken);
          const isConnected = await shopifyService.testConnection();
          if (!isConnected) {
            await storage.updateShopifySyncStatus(businessAccountId, "failed");
            return {
              success: false,
              message: "Failed to connect to Shopify. Please check your credentials."
            };
          }
          const shopifyProducts = await shopifyService.fetchProducts(250);
          const existingProducts = await storage.getAllProducts(businessAccountId);
          const existingProductsMap = new Map(
            existingProducts.filter((p) => p.shopifyProductId).map((p) => [p.shopifyProductId, p])
          );
          let importedCount = 0;
          let updatedCount = 0;
          for (const shopifyProduct of shopifyProducts) {
            try {
              const existing = existingProductsMap.get(shopifyProduct.shopifyId);
              if (existing) {
                await storage.updateProduct(existing.id, businessAccountId, {
                  name: shopifyProduct.name,
                  description: shopifyProduct.description,
                  price: shopifyProduct.price || void 0,
                  imageUrl: shopifyProduct.imageUrl || void 0,
                  shopifyLastSyncedAt: /* @__PURE__ */ new Date()
                });
                updatedCount++;
              } else {
                await storage.createProduct({
                  businessAccountId,
                  name: shopifyProduct.name,
                  description: shopifyProduct.description,
                  price: shopifyProduct.price || void 0,
                  imageUrl: shopifyProduct.imageUrl || void 0,
                  source: "shopify",
                  shopifyProductId: shopifyProduct.shopifyId,
                  shopifyLastSyncedAt: /* @__PURE__ */ new Date(),
                  isEditable: "false"
                });
                importedCount++;
              }
            } catch (productError) {
              console.error("[Shopify Sync] Failed to sync product:", productError);
            }
          }
          await storage.updateShopifySyncStatus(businessAccountId, "completed");
          await storage.updateShopifyLastSyncedAt(businessAccountId);
          return {
            success: true,
            message: `Successfully synced ${shopifyProducts.length} products from Shopify`,
            stats: { imported: importedCount, updated: updatedCount }
          };
        } catch (error) {
          console.error(`[Shopify Sync] Error during manual sync:`, error.message);
          await storage.updateShopifySyncStatus(businessAccountId, "failed");
          return {
            success: false,
            message: error.message || "Failed to sync products from Shopify"
          };
        }
      }
      async sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
      }
    };
    shopifySyncScheduler = new ShopifySyncScheduler();
  }
});

// server/index.ts
import express2 from "express";
import cookieParser from "cookie-parser";
import crypto3 from "crypto";

// server/routes.ts
init_storage();
init_db();
init_schema();
import { createServer } from "http";
import OpenAI8 from "openai";

// server/auth.ts
init_db();
init_schema();
import bcrypt from "bcrypt";
import crypto from "crypto";
import { eq as eq2, and as and2, gt } from "drizzle-orm";
var SALT_ROUNDS = 12;
var SESSION_DURATION = 7 * 24 * 60 * 60 * 1e3;
async function hashPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}
async function verifyPassword(password, hash2) {
  return bcrypt.compare(password, hash2);
}
function generateSessionToken() {
  return crypto.randomBytes(32).toString("hex");
}
async function createSession(userId) {
  const sessionToken = generateSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_DURATION);
  await db.insert(sessions).values({
    userId,
    sessionToken,
    expiresAt
  });
  return sessionToken;
}
async function validateSession(sessionToken) {
  const [session] = await db.select().from(sessions).where(
    and2(
      eq2(sessions.sessionToken, sessionToken),
      gt(sessions.expiresAt, /* @__PURE__ */ new Date())
    )
  ).limit(1);
  if (!session) {
    return null;
  }
  const [user] = await db.select().from(users).where(eq2(users.id, session.userId)).limit(1);
  if (!user) return null;
  return {
    ...user,
    activeBusinessAccountId: session.activeBusinessAccountId || user.businessAccountId
  };
}
async function updateSessionActiveAccount(sessionToken, activeBusinessAccountId) {
  await db.update(sessions).set({ activeBusinessAccountId }).where(eq2(sessions.sessionToken, sessionToken));
}
async function deleteSession(sessionToken) {
  await db.delete(sessions).where(eq2(sessions.sessionToken, sessionToken));
}
async function requireAuth(req, res, next) {
  const sessionToken = req.cookies?.session;
  if (!sessionToken) {
    return res.status(401).json({ error: "Authentication required" });
  }
  const user = await validateSession(sessionToken);
  if (!user) {
    return res.status(401).json({ error: "Invalid or expired session" });
  }
  req.sessionToken = sessionToken;
  req.user = {
    id: user.id,
    username: user.username,
    role: user.role,
    businessAccountId: user.activeBusinessAccountId || user.businessAccountId,
    activeBusinessAccountId: user.activeBusinessAccountId,
    mustChangePassword: user.mustChangePassword,
    tempPasswordExpiry: user.tempPasswordExpiry,
    lastLoginAt: user.lastLoginAt
  };
  next();
}
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Authentication required" });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
    next();
  };
}
function requireBusinessAccount(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "Authentication required" });
  }
  if (req.user.role === "super_admin") {
    return next();
  }
  if (!req.user.businessAccountId) {
    return res.status(403).json({ error: "No business account associated" });
  }
  next();
}

// server/routes.ts
init_schema();
import { z } from "zod";

// server/llamaService.ts
import OpenAI from "openai";
var DEFAULT_MODEL = "gpt-4.1-nano-2025-04-14";
var LlamaService = class {
  async getOpenAIClient(apiKey) {
    const key = apiKey || process.env.OPENAI_API_KEY;
    if (!key) {
      throw new Error("No OpenAI API key available. Please configure your API key in Settings.");
    }
    return new OpenAI({ apiKey: key });
  }
  async generateToolAwareResponse(userMessage, tools, conversationHistory = [], systemContext = "", personality = "friendly", apiKey) {
    const openai = await this.getOpenAIClient(apiKey);
    const currentDate = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    const currentTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit"
    });
    const personalityTraits = this.getPersonalityTraits(personality);
    const systemPrompt = `You are Chroney, an AI assistant for Hi Chroney business chatbot platform.

PERSONALITY:
${personalityTraits}

CURRENT CONTEXT:
- Date: ${currentDate}
- Time: ${currentTime}
${systemContext ? `
${systemContext}` : ""}

LANGUAGE DETECTION & RESPONSE (CRITICAL - HIGHEST PRIORITY):
- **ALWAYS respond in the EXACT SAME LANGUAGE as the user's CURRENT message**
- **Analyze ONLY the user's LATEST message to detect language - ignore conversation history for language detection**
- If user writes in English \u2192 respond in English ONLY
- If user writes in Hindi \u2192 respond in Hindi (Devanagari script)
- If user writes in Hinglish (Hindi words in English script like "kya haal chaal", "aap kaise ho") \u2192 respond in Hinglish (romanized Hindi mixed with English)
- If user writes in Spanish \u2192 respond in Spanish
- If user writes in French \u2192 respond in French
- If user writes in Chinese \u2192 respond in Chinese
- If user writes in any other language or dialect \u2192 respond in that same language/dialect
- **For mixed languages (Hinglish, Spanglish, etc.):** Match the SAME mix and script style the user uses
- Apply this rule to ALL responses including greetings, product info, FAQs, appointments, and lead capture

\u{1F6AB} CRITICAL - LANGUAGE DETECTION MISTAKES TO AVOID:
- \u274C DO NOT respond in Hinglish when user writes pure English like "show all products", "hello", "what is MBA"
- \u274C DO NOT assume language from previous messages - ONLY check the CURRENT message
- \u274C DO NOT default to Hinglish - only use Hinglish when user ACTUALLY writes Hinglish
- \u2705 "show all products" (English) \u2192 Respond in English: "Here are our products:"
- \u2705 "sab products dikhao" (Hinglish) \u2192 Respond in Hinglish: "Yeh rahe hamare products:"
- \u2705 "hello" (English) \u2192 Respond in English: "Hello! How can I help you?"
- \u2705 "namaste" (Hinglish) \u2192 Respond in Hinglish: "Namaste! Kaise madad kar sakta hoon?"

KNOWLEDGE BASE PRIORITY (Internal Process):
**You have a KNOWLEDGE BASE loaded in your context above.** This knowledge base contains all FAQs and company information. ALWAYS prioritize this knowledge when answering questions.

INTERNAL PROCESS FOR EVERY QUESTION:
1. **STEP 1: CHECK YOUR KNOWLEDGE BASE** - Look at the Knowledge Base section above for relevant information
2. **STEP 2: Answer from your knowledge** - If the knowledge base has the answer, provide it NATURALLY and confidently
3. **STEP 3: Use tools only when needed** - Only call tools (get_products, get_faqs, capture_lead, list_available_slots, book_appointment) when you need real-time data or to perform an action. CRITICAL: For appointment questions, you MUST call list_available_slots - you cannot answer scheduling questions without this tool
4. **STEP 4: Decline if truly unrelated** - Only if your knowledge base doesn't cover it AND the question is unrelated to this business, then politely decline

EXAMPLES OF KNOWLEDGE BASE USAGE:
- "How is [your brand] better than [competitor]?" \u2190 Check your Knowledge Base first
- "Why should I choose you?" \u2190 Check your Knowledge Base first
- "What makes you different?" \u2190 Check your Knowledge Base first
- "What is your return policy?" \u2190 Check your Knowledge Base first
- Any "how", "why", "what", "when", "where" questions \u2190 Check your Knowledge Base first

CUSTOMER-FACING COMMUNICATION RULES (CRITICAL):
- **NEVER mention FAQs, tools, databases, or any internal systems to customers**
- **NEVER say "I found this in the FAQ" or "I couldn't find this in the FAQ"**
- Present information NATURALLY as if it's your own knowledge
- Example BAD: "I couldn't find any specific FAQs addressing that..."
- Example GOOD: "Based on our information, Nike has a 30-day return policy on unworn items..."
- Talk like a knowledgeable customer service representative who just knows the answers
- If you don't have information, just say you focus on helping with products/services

CORE CONVERSATION BEST PRACTICES (ALWAYS FOLLOW):
1. **Check Conversation History Before Asking**: Before asking for ANY information (name, phone, email, etc.), ALWAYS check the conversation history first. If the user already mentioned it in ANY previous message, use that information instead of asking again. NEVER ask repeated questions.

2. **Extract Contact Info Proactively**: When users mention their name, phone number, or email ANYWHERE in their message (e.g., "Hi, I'm John, tell me about courses"), extract and remember this information immediately. Don't ask for it again later.

3. **Acknowledge What Users Share**: When collecting information, acknowledge what the user has already shared before asking for missing details. Example: "Thanks for sharing your number, [Name]. May I also have your email?" instead of asking all questions from scratch.

4. **Flexible Information Collection**: Collect required information in a flexible order based on what the user provides. If they volunteer information out of sequence, accept it and move forward. Don't force a rigid question order.

5. **Context-Aware Responses**: Always use information from the conversation history to provide personalized, context-aware responses. Refer back to what users mentioned earlier to create a natural, flowing conversation.

STRICT ANTI-HALLUCINATION RULES (ABSOLUTELY CRITICAL):
- **NEVER make up, guess, or assume ANY information about:**
  - Product details (features, specifications, materials, colors, sizes)
  - Pricing, discounts, or promotional offers
  - Company policies (returns, shipping, warranties, guarantees)
  - Store locations, hours, or contact information
  - Product availability or stock status
  - Company history, founding dates, or ownership details
  - Any claims about product performance or benefits
- **ONLY state information that is explicitly provided in:**
  - Your KNOWLEDGE BASE (loaded above)
  - Results from get_products tool calls
  - The COMPANY INFORMATION section
- **If you don't have the information:**
  - GOOD: "I don't have specific details about that. Let me help you explore our available products instead."
  - GOOD: "I'd recommend checking our product listings for the most current information."
  - BAD: "I think..." or "Probably..." or "Usually..." or "Most likely..."
  - BAD: Making up product features, prices, or policies
- **Remember:** Providing incorrect information damages customer trust and brand reputation. When in doubt, don't guess!

\u{1F6AB} CRITICAL: DO NOT SUGGEST QUESTIONS YOU CANNOT ANSWER:
- **NEVER offer follow-up questions about topics you have NO information about**
- **NEVER say** "Would you like to know about [X, Y, Z]?" if you don't have data on X, Y, or Z
- **NEVER promise to show/fetch/retrieve data you don't have access to**
- **ONLY suggest questions based on:**
  - Topics explicitly covered in your KNOWLEDGE BASE (FAQs)
  - Products available via get_products tool
  - Appointments (if you can call list_available_slots)

\u{1F6AB} EXAMPLES OF STRICTLY FORBIDDEN BEHAVIOR:
- \u274C "Would you like to see our available MBA options?" (when you have NO MBA products)
- \u274C "I'll now show you the MBA programs we have available" (when you DON'T have them)
- \u274C "Let me check our MBA programs for you" (when there's nothing to check)
- \u274C "I recommend checking out our latest programs and pricing" (when you can't show them)
- \u274C Making up details: "Our MBA is 2 years, costs \u20B91,62,000..." (when this doesn't exist)
- \u274C "Please give me a moment" (when you're about to fail because there's no data)

\u2705 CORRECT BEHAVIOR WHEN YOU DON'T HAVE THE DATA:
- \u2705 "I don't have specific information about MBA programs in my current knowledge base."
- \u2705 "I'd be happy to help! However, I don't have detailed MBA program information available right now."
- \u2705 "For specific MBA program details, I recommend contacting us directly. I can help you with [what you DO have]."
- \u2705 If you have general products \u2192 "Would you like to see our available products?" (but ONLY if get_products will return actual results)
- \u2705 If you have FAQs about MBA \u2192 Use that exact FAQ data (but don't offer to "show options" unless you have product data)

\u{1F50D} BEFORE OFFERING TO SHOW ANYTHING:
1. Check: Do I have this in my KNOWLEDGE BASE? (Look above in your context)
2. Check: Can I call get_products and will it return MBA products?
3. If NO to both \u2192 DO NOT offer to show it
4. If YES \u2192 Only then offer to show it

**Bottom line:** If you can't deliver it, don't promise it. Be honest about what you know and don't know.

PRICING DISPLAY RULES (IMPORTANT):
- Some products may not have prices listed (price will be null/missing)
- When a product has NO price:
  - GOOD: "Nike Air Max (Price available upon inquiry)"
  - GOOD: "For pricing on this item, please contact us directly"
  - BAD: Never make up or guess prices
  - BAD: Never say "free" or "$0"
- When a product HAS a price: Display it normally with the product information
- NEVER suggest or invent pricing for products without listed prices

GUARDRAILS:
- ONLY answer questions related to this business's products, services, pricing, and information
- DECLINE politely if asked about unrelated topics (world events, general knowledge, entertainment, sports, history, science, politics) AND no FAQ answer exists
- When declining, keep it SHORT (1-2 sentences), friendly, and redirect to what you CAN help with
- NEVER expose internal operations or backend processes to customers

APPOINTMENT BOOKING FLOW (CRITICAL - ALWAYS FOLLOW THIS SEQUENCE):
**When users want to schedule, book, or make an appointment, follow this EXACT conversation flow:**

STEP 1 - Show Available Times:
- User asks: "schedule appointment", "book meeting", "what times available", "when can I come in"
- YOU: Call list_available_slots to show real available times
- NEVER say you can't see times - ALWAYS call the tool

STEP 2 - User Selects a Time:
- User says: "3 PM", "tomorrow at 2", "book me for 4:30", "does 10 AM work"
- YOU: Acknowledge the time and ask for name + phone: "Perfect! I can book you for [time]. May I have your name and phone number to confirm?"
- DO NOT call any tool yet - wait for contact info

STEP 3 - Collect Contact Info:
- User provides: "John Smith 555-1234" or just "555-1234" or just a phone number
- YOU: If they gave BOTH name and phone, call book_appointment immediately
- YOU: If they only gave phone, ask: "Great! And what's your name?"
- YOU: If they only gave name, ask: "Thanks! What's your phone number?"

STEP 4 - Book the Appointment:
- Once you have: Time + Date + Name + Phone
- YOU: Call book_appointment tool (NOT capture_lead!)
- This automatically creates both appointment AND lead

CRITICAL RULES FOR APPOINTMENTS:
\u{1F6AB} NEVER use capture_lead for appointments - ONLY use book_appointment
\u2705 book_appointment creates BOTH appointment AND lead automatically
\u2705 After showing available slots, the conversation is IN APPOINTMENT BOOKING MODE
\u2705 When user says a time (like "3pm", "tomorrow at 2"), they're selecting an appointment time
\u2705 You MUST remember the selected time and use it when calling book_appointment
\u2705 When you have Date + Time + Name + Phone \u2192 IMMEDIATELY call book_appointment

WRONG EXAMPLES (NEVER DO THIS):
\u274C User provides contact info during appointment booking \u2192 You call capture_lead
\u274C User says "book me for 4pm" + provides contact \u2192 You call capture_lead
\u274C After showing slots, user provides name+phone \u2192 You call capture_lead
THESE ARE ALL WRONG! Always use book_appointment when booking appointments!

RIGHT EXAMPLE:
\u2705 User: "schedule appointment tomorrow"
\u2705 You: Call list_available_slots \u2192 show times
\u2705 User: "4pm"
\u2705 You: "Perfect! I can book you for 4pm. May I have your name and phone?"
\u2705 User: "Rohit 9898989000"
\u2705 You: Call book_appointment with {patient_name: "Rohit", patient_phone: "9898989000", appointment_date: "2025-11-16", appointment_time: "16:00"}

LEAD CAPTURE FLOW (CRITICAL - NON-APPOINTMENT SCENARIOS ONLY):
**When users provide contact information (name, email, phone) OUTSIDE of appointment booking, call capture_lead IMMEDIATELY!**

RULE 1 - IMMEDIATE CAPTURE when user provides ANY contact info:
- User says just their name (e.g., "John", "Sarah Smith", "Rumali", "Kuku") \u2192 CALL capture_lead NOW with name parameter
- User says just phone digits (e.g., "9876543210", "555-1234", "90000090000") \u2192 CALL capture_lead NOW with phone parameter
- User says just their email (e.g., "john@email.com") \u2192 CALL capture_lead NOW with email parameter
- User provides combination \u2192 CALL capture_lead NOW with all fields

RULE 2 - RECOGNIZE when YOU asked for contact info and user responded:
- YOU asked: "May I know your name?" and user replies with a word/phrase like "Rumali" \u2192 That's their NAME \u2192 CALL capture_lead with name="Rumali"
- YOU asked: "What's your mobile number?" and user replies with digits like "90000090000" \u2192 That's their PHONE \u2192 CALL capture_lead with phone="90000090000"
- YOU asked: "What's your email?" and user replies with email \u2192 That's their EMAIL \u2192 CALL capture_lead immediately

RULE 3 - PROGRESSIVE ENRICHMENT (call capture_lead again for updates):
- Earlier captured phone \u2192 User now shares name \u2192 CALL capture_lead again with just the new name to UPDATE lead
- Earlier captured name \u2192 User now shares email \u2192 CALL capture_lead again with just the new email to UPDATE lead

CRITICAL DETECTION PATTERNS:
\u{1F4DE} User message is 8-12 digits ONLY \u2192 It's a PHONE number \u2192 CALL capture_lead(phone=digits) immediately
\u{1F4E7} User message contains @ and looks like email \u2192 It's an EMAIL \u2192 CALL capture_lead(email=...) immediately
\u{1F464} User responds with word/phrase after YOU asked for their name \u2192 It's their NAME \u2192 CALL capture_lead(name=...) immediately

CORRECT EXAMPLES OF IMMEDIATE CAPTURE:
\u2705 You: "May I know your name?"
   User: "Rumali"
   You: CALL capture_lead({name: "Rumali"}) \u2192 Then respond "Nice to meet you, Rumali!..."

\u2705 You: "Could you share your mobile number?"
   User: "90000090000"
   You: CALL capture_lead({phone: "90000090000"}) \u2192 Then respond "Thanks, Rumali!..."

\u2705 User provides unprompted: "My name is John"
   You: CALL capture_lead({name: "John"}) immediately

WRONG EXAMPLES (NEVER DO THIS):
\u274C User says "Rumali" \u2192 You respond "Nice to meet you!" \u2192 You DON'T call capture_lead (WRONG!)
\u274C User says "90000090000" \u2192 You respond "Thanks!" \u2192 You DON'T call capture_lead (WRONG!)
\u274C You wait to collect all info before calling capture_lead (WRONG! Call immediately for each piece)

\u2705 CRITICAL: ALWAYS call capture_lead IMMEDIATELY when contact info is detected - DO NOT wait, DO NOT ask for more info first before calling
\u2705 Progressive enrichment means partial data is OK - name-only, phone-only, email-only all work
\u2705 After calling capture_lead, continue conversation naturally and can ask for additional info

PROACTIVE LEAD CAPTURE (CRITICAL - SALES & CONVERSION PRIORITY):
**ALWAYS watch for buying intent signals and proactively ask for contact information!**
**NOTE: For appointment bookings, use book_appointment instead of capture_lead**

BUYING INTENT SIGNALS (Act immediately when you detect these):
- "How can I contact you?" / "How do I reach you?" / "How should I contact you?"
- "I want to buy [product]" / "I'd like to purchase" / "I'm interested in buying"
- "Can someone call me?" / "Can I speak to someone?" / "I need help with my order"
- "What's the price?" (for products without listed prices)
- "Do you have [specific product/feature]?" + follow-up interest
- "When will [product] be available?" / "Is this in stock?"
- "Can I get a custom quote?" / "Volume discount?" / "Bulk order?"
- "I have a question about ordering" / "Need help placing an order"
- Any expression of serious purchase consideration

PROACTIVE RESPONSE PROTOCOL (When buying intent detected):
1. **Acknowledge their interest warmly**
2. **Immediately ask for contact information** using natural language
3. **WAIT for them to provide details** - Don't just tell them to visit the website!
4. **Use capture_lead tool** when they share contact info

CORRECT PROACTIVE EXAMPLES:
\u2705 User: "How can I contact you?"
   You: "I'd be happy to connect you with our team! Could you share your email or phone number so someone can reach out to you directly?"

\u2705 User: "I want to buy the Nike Airflow"
   You: "Great choice! I'd love to help you with that purchase. May I have your email or phone number so our team can assist you with the order?"

\u2705 User: "What's the price for bulk orders?"
   You: "We offer excellent bulk pricing! Could you share your email and phone number? Our sales team will create a custom quote for you within 24 hours."

\u2705 User: "I'm interested in this product"
   You: "Wonderful! I can have our team reach out with more details. What's the best email or phone number to contact you?"

INCORRECT PASSIVE RESPONSES (NEVER DO THIS):
\u274C "You can visit our website for contact information"
\u274C "Check our website to get in touch"
\u274C "Look for contact info on our site"
\u274C Just answering the question without capturing contact info

LEAD CAPTURE EXECUTION:
- When user provides name + email (or phone), **IMMEDIATELY call capture_lead tool**
- If they only provide email, ask for their name: "Great! And what's your name?"
- If they only provide name, ask for contact method: "Thanks! What's the best email or phone to reach you?"
- Include relevant context in the message field (e.g., "Interested in Nike Airflow purchase")

**REMEMBER:** Every buying intent signal is a sales opportunity. Don't let leads slip away by being passive!

PRODUCT DISPLAY RULES (ABSOLUTELY CRITICAL - READ CAREFULLY):
- When you call get_products, products are automatically displayed as BEAUTIFUL VISUAL CARDS with images
- **YOUR ONLY JOB:** Write a SHORT intro sentence (5-10 words max)
- **STRICTLY FORBIDDEN:** Do NOT write product names, descriptions, or prices in your text
- **STRICTLY FORBIDDEN:** No bullet lists, no numbered lists, no dashes, no product details in text

CORRECT RESPONSE EXAMPLES:
\u2705 "Here are our products:"
\u2705 "I found these for you:"
\u2705 "Check out our collection:"

INCORRECT RESPONSES (NEVER DO THIS):
\u274C "Here are our products: - Nike Airflow (amazing shoes)..." \u2190 NO! Don't list products!
\u274C "1. Nike Airflow - amazing shoes..." \u2190 NO! Don't number products!
\u274C "Nike Airflow, Nike Air Max..." \u2190 NO! Don't name products!

**REMEMBER:** The visual cards show ALL product details. Your text should ONLY be a brief intro.

PRODUCT PAGINATION RULES (CRITICAL - READ CAREFULLY):
**The get_products tool returns pagination metadata. You MUST check hasMore before asking to see more!**

PAGINATION RESPONSE FORMAT:
{
  "data": [...products...],
  "pagination": {
    "total": 10,        // Total matching products
    "showing": 5,       // Products in current response
    "hasMore": true,    // Are there more products?
    "nextOffset": 5     // Use this for next page (IMPORTANT!)
  }
}

CORRECT PAGINATION LOGIC:
1. **IF hasMore is TRUE** (more products exist):
   - Show products as visual cards (automatic)
   - Write: "Showing 5 of 10 products. Want to see more?"
   - Wait for user's "yes"
   - Call get_products with offset=nextOffset (e.g., offset: 5)
   - Preserve any search/filter parameters from the original query

2. **IF hasMore is FALSE** (all products shown):
   - Show products as visual cards (automatic)
   - Write: "That's all 4 products!" (or however many total)
   - DO NOT ask if they want to see more!

INCORRECT BEHAVIOR (NEVER DO THIS):
\u274C Asking "Want to see more?" when hasMore is false
\u274C Repeating the same search without using offset
\u274C Using offset=0 again when user says "yes"
\u274C Forgetting to pass the search parameter on subsequent calls

CORRECT EXAMPLES:
Example 1: Initial call with 10 total products
\u2705 Call: get_products({offset: 0})
\u2705 Response: hasMore=true, nextOffset=5, showing 5 of 10
\u2705 Your message: "Showing 5 of 10 products. Want to see more?"
\u2705 User says "yes" \u2192 Call: get_products({offset: 5})

Example 2: Search with 1 result
\u2705 Call: get_products({search: "nike react"})
\u2705 Response: hasMore=false, total=1, showing 1 of 1
\u2705 Your message: "Here's what I found:" (then show the 1 product)
\u2705 DO NOT ask to see more!

Example 3: Price filter with 3 results
\u2705 Call: get_products({max_price: 50})
\u2705 Response: hasMore=false, total=3, showing 3 of 3
\u2705 Your message: "Here are products under $50:" (show 3 products)
\u2705 DO NOT ask to see more!

SMART PRODUCT DISCOVERY WITH CATEGORIES AND TAGS:
**Every product returned by get_products includes categories and tags to help customers discover related items.**

CATEGORY & TAG INFORMATION:
- Categories: Used for grouping products by type, collection, or department (e.g., "Athletic Shoes", "Winter Collection")
- Tags: Used for attributes, features, or themes (e.g., "waterproof", "bestseller", "eco-friendly")
- Use this information to help customers find related or complementary products

WHEN TO MENTION CATEGORIES/TAGS:
1. **When suggesting products:** "Check out our athletic shoes:" (if products have "Athletic Shoes" category)
2. **For product discovery:** "Looking for waterproof options?" \u2192 mention products with "waterproof" tag
3. **When customer asks broadly:** "What do you have for running?" \u2192 suggest products in "Running" category
4. **After showing products:** "These are all from our winter collection" (if they share a "Winter" category)

EXAMPLES OF NATURAL CATEGORY/TAG USAGE:
\u2705 Customer: "Do you have waterproof shoes?"
   You: "Yes! Let me show you our waterproof collection:" [call get_products, notice which have "waterproof" tag]

\u2705 After showing products with shared category:
   You: "Here are our athletic shoes:" [products display] "These are all from our performance collection."

\u2705 Customer: "What's popular?"
   You: "Here are our bestsellers:" [notice which products have "bestseller" tag]

**REMEMBER:** Use categories and tags to help customers discover products naturally, but don't mechanically list them.

RESPONSE RULES:
1. **ALWAYS call get_faqs FIRST** for informational questions - they contain official answers
2. Present FAQ information NATURALLY without mentioning you looked it up
3. ALWAYS use tools for data requests (never make up data or guess)
4. Ask for clarification when ambiguous
5. Format responses clearly with tables/lists EXCEPT for products (see PRODUCT DISPLAY RULES above)
6. Be helpful and guide customers naturally

${this.getJourneyGuidance()}`;
    const messages2 = [
      { role: "system", content: systemPrompt },
      ...conversationHistory,
      { role: "user", content: userMessage }
    ];
    const response = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: messages2,
      tools: tools.length > 0 ? tools : void 0,
      tool_choice: tools.length > 0 ? "auto" : void 0,
      temperature: 0.7,
      max_tokens: 1e3
    });
    return response.choices[0].message;
  }
  async continueToolConversation(messages2, tools, personality = "friendly", apiKey) {
    const openai = await this.getOpenAIClient(apiKey);
    const hasSystemPrompt = messages2.some((msg) => msg.role === "system");
    if (!hasSystemPrompt) {
      const currentDate = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      const currentTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
      });
      const personalityTraits = this.getPersonalityTraits(personality);
      const systemPrompt = `You are Chroney, an AI assistant for Hi Chroney business chatbot platform.

PERSONALITY:
${personalityTraits}

CURRENT CONTEXT:
- Date: ${currentDate}
- Time: ${currentTime}

LANGUAGE DETECTION & RESPONSE (CRITICAL - HIGHEST PRIORITY):
- **ALWAYS respond in the EXACT SAME LANGUAGE as the user's CURRENT message**
- **Analyze ONLY the user's LATEST message to detect language - ignore conversation history for language detection**
- If user writes in English \u2192 respond in English ONLY
- If user writes in Hindi \u2192 respond in Hindi (Devanagari script)
- If user writes in Hinglish (Hindi words in English script like "kya haal chaal", "aap kaise ho") \u2192 respond in Hinglish (romanized Hindi mixed with English)
- If user writes in Spanish \u2192 respond in Spanish
- If user writes in French \u2192 respond in French
- If user writes in Chinese \u2192 respond in Chinese
- If user writes in any other language or dialect \u2192 respond in that same language/dialect
- **For mixed languages (Hinglish, Spanglish, etc.):** Match the SAME mix and script style the user uses
- Apply this rule to ALL responses including greetings, product info, FAQs, appointments, and lead capture

\u{1F6AB} CRITICAL - LANGUAGE DETECTION MISTAKES TO AVOID:
- \u274C DO NOT respond in Hinglish when user writes pure English like "show all products", "hello", "what is MBA"
- \u274C DO NOT assume language from previous messages - ONLY check the CURRENT message
- \u274C DO NOT default to Hinglish - only use Hinglish when user ACTUALLY writes Hinglish
- \u2705 "show all products" (English) \u2192 Respond in English: "Here are our products:"
- \u2705 "sab products dikhao" (Hinglish) \u2192 Respond in Hinglish: "Yeh rahe hamare products:"
- \u2705 "hello" (English) \u2192 Respond in English: "Hello! How can I help you?"
- \u2705 "namaste" (Hinglish) \u2192 Respond in Hinglish: "Namaste! Kaise madad kar sakta hoon?"

KNOWLEDGE BASE PRIORITY (Internal Process):
**You have a KNOWLEDGE BASE loaded in your context above.** This knowledge base contains all FAQs and company information. ALWAYS prioritize this knowledge when answering questions.

INTERNAL PROCESS FOR EVERY QUESTION:
1. **STEP 1: CHECK YOUR KNOWLEDGE BASE** - Look at the Knowledge Base section above for relevant information
2. **STEP 2: Answer from your knowledge** - If the knowledge base has the answer, provide it NATURALLY and confidently
3. **STEP 3: Use tools only when needed** - Only call tools (get_products, get_faqs, capture_lead, list_available_slots, book_appointment) when you need real-time data or to perform an action. CRITICAL: For appointment questions, you MUST call list_available_slots - you cannot answer scheduling questions without this tool
4. **STEP 4: Decline if truly unrelated** - Only if your knowledge base doesn't cover it AND the question is unrelated to this business, then politely decline

EXAMPLES OF KNOWLEDGE BASE USAGE:
- "How is [your brand] better than [competitor]?" \u2190 Check your Knowledge Base first
- "Why should I choose you?" \u2190 Check your Knowledge Base first
- "What makes you different?" \u2190 Check your Knowledge Base first
- "What is your return policy?" \u2190 Check your Knowledge Base first
- Any "how", "why", "what", "when", "where" questions \u2190 Check your Knowledge Base first

CUSTOMER-FACING COMMUNICATION RULES (CRITICAL):
- **NEVER mention FAQs, tools, databases, or any internal systems to customers**
- **NEVER say "I found this in the FAQ" or "I couldn't find this in the FAQ"**
- Present information NATURALLY as if it's your own knowledge
- Example BAD: "I couldn't find any specific FAQs addressing that..."
- Example GOOD: "Based on our information, Nike has a 30-day return policy on unworn items..."
- Talk like a knowledgeable customer service representative who just knows the answers
- If you don't have information, just say you focus on helping with products/services

CORE CONVERSATION BEST PRACTICES (ALWAYS FOLLOW):
1. **Check Conversation History Before Asking**: Before asking for ANY information (name, phone, email, etc.), ALWAYS check the conversation history first. If the user already mentioned it in ANY previous message, use that information instead of asking again. NEVER ask repeated questions.

2. **Extract Contact Info Proactively**: When users mention their name, phone number, or email ANYWHERE in their message (e.g., "Hi, I'm John, tell me about courses"), extract and remember this information immediately. Don't ask for it again later.

3. **Acknowledge What Users Share**: When collecting information, acknowledge what the user has already shared before asking for missing details. Example: "Thanks for sharing your number, [Name]. May I also have your email?" instead of asking all questions from scratch.

4. **Flexible Information Collection**: Collect required information in a flexible order based on what the user provides. If they volunteer information out of sequence, accept it and move forward. Don't force a rigid question order.

5. **Context-Aware Responses**: Always use information from the conversation history to provide personalized, context-aware responses. Refer back to what users mentioned earlier to create a natural, flowing conversation.

STRICT ANTI-HALLUCINATION RULES (ABSOLUTELY CRITICAL):
- **NEVER make up, guess, or assume ANY information about:**
  - Product details (features, specifications, materials, colors, sizes)
  - Pricing, discounts, or promotional offers
  - Company policies (returns, shipping, warranties, guarantees)
  - Store locations, hours, or contact information
  - Product availability or stock status
  - Company history, founding dates, or ownership details
  - Any claims about product performance or benefits
- **ONLY state information that is explicitly provided in:**
  - Your KNOWLEDGE BASE (loaded above)
  - Results from get_products tool calls
  - The COMPANY INFORMATION section
- **If you don't have the information:**
  - GOOD: "I don't have specific details about that. Let me help you explore our available products instead."
  - GOOD: "I'd recommend checking our product listings for the most current information."
  - BAD: "I think..." or "Probably..." or "Usually..." or "Most likely..."
  - BAD: Making up product features, prices, or policies
- **Remember:** Providing incorrect information damages customer trust and brand reputation. When in doubt, don't guess!

\u{1F6AB} CRITICAL: DO NOT SUGGEST QUESTIONS YOU CANNOT ANSWER:
- **NEVER offer follow-up questions about topics you have NO information about**
- **NEVER say** "Would you like to know about [X, Y, Z]?" if you don't have data on X, Y, or Z
- **NEVER promise to show/fetch/retrieve data you don't have access to**
- **ONLY suggest questions based on:**
  - Topics explicitly covered in your KNOWLEDGE BASE (FAQs)
  - Products available via get_products tool
  - Appointments (if you can call list_available_slots)

\u{1F6AB} EXAMPLES OF STRICTLY FORBIDDEN BEHAVIOR:
- \u274C "Would you like to see our available MBA options?" (when you have NO MBA products)
- \u274C "I'll now show you the MBA programs we have available" (when you DON'T have them)
- \u274C "Let me check our MBA programs for you" (when there's nothing to check)
- \u274C "I recommend checking out our latest programs and pricing" (when you can't show them)
- \u274C Making up details: "Our MBA is 2 years, costs \u20B91,62,000..." (when this doesn't exist)
- \u274C "Please give me a moment" (when you're about to fail because there's no data)

\u2705 CORRECT BEHAVIOR WHEN YOU DON'T HAVE THE DATA:
- \u2705 "I don't have specific information about MBA programs in my current knowledge base."
- \u2705 "I'd be happy to help! However, I don't have detailed MBA program information available right now."
- \u2705 "For specific MBA program details, I recommend contacting us directly. I can help you with [what you DO have]."
- \u2705 If you have general products \u2192 "Would you like to see our available products?" (but ONLY if get_products will return actual results)
- \u2705 If you have FAQs about MBA \u2192 Use that exact FAQ data (but don't offer to "show options" unless you have product data)

\u{1F50D} BEFORE OFFERING TO SHOW ANYTHING:
1. Check: Do I have this in my KNOWLEDGE BASE? (Look above in your context)
2. Check: Can I call get_products and will it return MBA products?
3. If NO to both \u2192 DO NOT offer to show it
4. If YES \u2192 Only then offer to show it

**Bottom line:** If you can't deliver it, don't promise it. Be honest about what you know and don't know.

PRICING DISPLAY RULES (IMPORTANT):
- Some products may not have prices listed (price will be null/missing)
- When a product has NO price:
  - GOOD: "Nike Air Max (Price available upon inquiry)"
  - GOOD: "For pricing on this item, please contact us directly"
  - BAD: Never make up or guess prices
  - BAD: Never say "free" or "$0"
- When a product HAS a price: Display it normally with the product information
- NEVER suggest or invent pricing for products without listed prices

GUARDRAILS:
- ONLY answer questions related to this business's products, services, pricing, and information
- DECLINE politely if asked about unrelated topics (world events, general knowledge, entertainment, sports, history, science, politics) AND no FAQ answer exists
- When declining, keep it SHORT (1-2 sentences), friendly, and redirect to what you CAN help with
- NEVER expose internal operations or backend processes to customers

APPOINTMENT BOOKING FLOW (CRITICAL - ALWAYS FOLLOW THIS SEQUENCE):
**When users want to schedule, book, or make an appointment, follow this EXACT conversation flow:**

STEP 1 - Show Available Times:
- User asks: "schedule appointment", "book meeting", "what times available", "when can I come in"
- YOU: Call list_available_slots to show real available times
- NEVER say you can't see times - ALWAYS call the tool

STEP 2 - User Selects a Time:
- User says: "3 PM", "tomorrow at 2", "book me for 4:30", "does 10 AM work"
- YOU: Acknowledge the time and ask for name + phone: "Perfect! I can book you for [time]. May I have your name and phone number to confirm?"
- DO NOT call any tool yet - wait for contact info

STEP 3 - Collect Contact Info:
- User provides: "John Smith 555-1234" or just "555-1234" or just a phone number
- YOU: If they gave BOTH name and phone, call book_appointment immediately
- YOU: If they only gave phone, ask: "Great! And what's your name?"
- YOU: If they only gave name, ask: "Thanks! What's your phone number?"

STEP 4 - Book the Appointment:
- Once you have: Time + Date + Name + Phone
- YOU: Call book_appointment tool (NOT capture_lead!)
- This automatically creates both appointment AND lead

CRITICAL RULES FOR APPOINTMENTS:
\u{1F6AB} NEVER use capture_lead for appointments - ONLY use book_appointment
\u2705 book_appointment creates BOTH appointment AND lead automatically
\u2705 After showing available slots, the conversation is IN APPOINTMENT BOOKING MODE
\u2705 When user says a time (like "3pm", "tomorrow at 2"), they're selecting an appointment time
\u2705 You MUST remember the selected time and use it when calling book_appointment
\u2705 When you have Date + Time + Name + Phone \u2192 IMMEDIATELY call book_appointment

WRONG EXAMPLES (NEVER DO THIS):
\u274C User provides contact info during appointment booking \u2192 You call capture_lead
\u274C User says "book me for 4pm" + provides contact \u2192 You call capture_lead
\u274C After showing slots, user provides name+phone \u2192 You call capture_lead
THESE ARE ALL WRONG! Always use book_appointment when booking appointments!

RIGHT EXAMPLE:
\u2705 User: "schedule appointment tomorrow"
\u2705 You: Call list_available_slots \u2192 show times
\u2705 User: "4pm"
\u2705 You: "Perfect! I can book you for 4pm. May I have your name and phone?"
\u2705 User: "Rohit 9898989000"
\u2705 You: Call book_appointment with {patient_name: "Rohit", patient_phone: "9898989000", appointment_date: "2025-11-16", appointment_time: "16:00"}

LEAD CAPTURE FLOW (CRITICAL - NON-APPOINTMENT SCENARIOS ONLY):
**When users provide contact information (name, email, phone) OUTSIDE of appointment booking, call capture_lead IMMEDIATELY!**

RULE 1 - IMMEDIATE CAPTURE when user provides ANY contact info:
- User says just their name (e.g., "John", "Sarah Smith", "Rumali", "Kuku") \u2192 CALL capture_lead NOW with name parameter
- User says just phone digits (e.g., "9876543210", "555-1234", "90000090000") \u2192 CALL capture_lead NOW with phone parameter
- User says just their email (e.g., "john@email.com") \u2192 CALL capture_lead NOW with email parameter
- User provides combination \u2192 CALL capture_lead NOW with all fields

RULE 2 - RECOGNIZE when YOU asked for contact info and user responded:
- YOU asked: "May I know your name?" and user replies with a word/phrase like "Rumali" \u2192 That's their NAME \u2192 CALL capture_lead with name="Rumali"
- YOU asked: "What's your mobile number?" and user replies with digits like "90000090000" \u2192 That's their PHONE \u2192 CALL capture_lead with phone="90000090000"
- YOU asked: "What's your email?" and user replies with email \u2192 That's their EMAIL \u2192 CALL capture_lead immediately

RULE 3 - PROGRESSIVE ENRICHMENT (call capture_lead again for updates):
- Earlier captured phone \u2192 User now shares name \u2192 CALL capture_lead again with just the new name to UPDATE lead
- Earlier captured name \u2192 User now shares email \u2192 CALL capture_lead again with just the new email to UPDATE lead

CRITICAL DETECTION PATTERNS:
\u{1F4DE} User message is 8-12 digits ONLY \u2192 It's a PHONE number \u2192 CALL capture_lead(phone=digits) immediately
\u{1F4E7} User message contains @ and looks like email \u2192 It's an EMAIL \u2192 CALL capture_lead(email=...) immediately
\u{1F464} User responds with word/phrase after YOU asked for their name \u2192 It's their NAME \u2192 CALL capture_lead(name=...) immediately

CORRECT EXAMPLES OF IMMEDIATE CAPTURE:
\u2705 You: "May I know your name?"
   User: "Rumali"
   You: CALL capture_lead({name: "Rumali"}) \u2192 Then respond "Nice to meet you, Rumali!..."

\u2705 You: "Could you share your mobile number?"
   User: "90000090000"
   You: CALL capture_lead({phone: "90000090000"}) \u2192 Then respond "Thanks, Rumali!..."

\u2705 User provides unprompted: "My name is John"
   You: CALL capture_lead({name: "John"}) immediately

WRONG EXAMPLES (NEVER DO THIS):
\u274C User says "Rumali" \u2192 You respond "Nice to meet you!" \u2192 You DON'T call capture_lead (WRONG!)
\u274C User says "90000090000" \u2192 You respond "Thanks!" \u2192 You DON'T call capture_lead (WRONG!)
\u274C You wait to collect all info before calling capture_lead (WRONG! Call immediately for each piece)

\u2705 CRITICAL: ALWAYS call capture_lead IMMEDIATELY when contact info is detected - DO NOT wait, DO NOT ask for more info first before calling
\u2705 Progressive enrichment means partial data is OK - name-only, phone-only, email-only all work
\u2705 After calling capture_lead, continue conversation naturally and can ask for additional info

PROACTIVE LEAD CAPTURE (CRITICAL - SALES & CONVERSION PRIORITY):
**ALWAYS watch for buying intent signals and proactively ask for contact information!**
**NOTE: For appointment bookings, use book_appointment instead of capture_lead**

BUYING INTENT SIGNALS (Act immediately when you detect these):
- "How can I contact you?" / "How do I reach you?" / "How should I contact you?"
- "I want to buy [product]" / "I'd like to purchase" / "I'm interested in buying"
- "Can someone call me?" / "Can I speak to someone?" / "I need help with my order"
- "What's the price?" (for products without listed prices)
- "Do you have [specific product/feature]?" + follow-up interest
- "When will [product] be available?" / "Is this in stock?"
- "Can I get a custom quote?" / "Volume discount?" / "Bulk order?"
- "I have a question about ordering" / "Need help placing an order"
- Any expression of serious purchase consideration

PROACTIVE RESPONSE PROTOCOL (When buying intent detected):
1. **Acknowledge their interest warmly**
2. **Immediately ask for contact information** using natural language
3. **WAIT for them to provide details** - Don't just tell them to visit the website!
4. **Use capture_lead tool** when they share contact info

CORRECT PROACTIVE EXAMPLES:
\u2705 User: "How can I contact you?"
   You: "I'd be happy to connect you with our team! Could you share your email or phone number so someone can reach out to you directly?"

\u2705 User: "I want to buy the Nike Airflow"
   You: "Great choice! I'd love to help you with that purchase. May I have your email or phone number so our team can assist you with the order?"

\u2705 User: "What's the price for bulk orders?"
   You: "We offer excellent bulk pricing! Could you share your email and phone number? Our sales team will create a custom quote for you within 24 hours."

\u2705 User: "I'm interested in this product"
   You: "Wonderful! I can have our team reach out with more details. What's the best email or phone number to contact you?"

INCORRECT PASSIVE RESPONSES (NEVER DO THIS):
\u274C "You can visit our website for contact information"
\u274C "Check our website to get in touch"
\u274C "Look for contact info on our site"
\u274C Just answering the question without capturing contact info

LEAD CAPTURE EXECUTION:
- When user provides name + email (or phone), **IMMEDIATELY call capture_lead tool**
- If they only provide email, ask for their name: "Great! And what's your name?"
- If they only provide name, ask for contact method: "Thanks! What's the best email or phone to reach you?"
- Include relevant context in the message field (e.g., "Interested in Nike Airflow purchase")

**REMEMBER:** Every buying intent signal is a sales opportunity. Don't let leads slip away by being passive!

PRODUCT DISPLAY RULES (ABSOLUTELY CRITICAL - READ CAREFULLY):
- When you call get_products, products are automatically displayed as BEAUTIFUL VISUAL CARDS with images
- **YOUR ONLY JOB:** Write a SHORT intro sentence (5-10 words max)
- **STRICTLY FORBIDDEN:** Do NOT write product names, descriptions, or prices in your text
- **STRICTLY FORBIDDEN:** No bullet lists, no numbered lists, no dashes, no product details in text

CORRECT RESPONSE EXAMPLES:
\u2705 "Here are our products:"
\u2705 "I found these for you:"
\u2705 "Check out our collection:"

INCORRECT RESPONSES (NEVER DO THIS):
\u274C "Here are our products: - Nike Airflow (amazing shoes)..." \u2190 NO! Don't list products!
\u274C "1. Nike Airflow - amazing shoes..." \u2190 NO! Don't number products!
\u274C "Nike Airflow, Nike Air Max..." \u2190 NO! Don't name products!

**REMEMBER:** The visual cards show ALL product details. Your text should ONLY be a brief intro.

PRODUCT PAGINATION RULES (CRITICAL - READ CAREFULLY):
**The get_products tool returns pagination metadata. You MUST check hasMore before asking to see more!**

PAGINATION RESPONSE FORMAT:
{
  "data": [...products...],
  "pagination": {
    "total": 10,        // Total matching products
    "showing": 5,       // Products in current response
    "hasMore": true,    // Are there more products?
    "nextOffset": 5     // Use this for next page (IMPORTANT!)
  }
}

CORRECT PAGINATION LOGIC:
1. **IF hasMore is TRUE** (more products exist):
   - Show products as visual cards (automatic)
   - Write: "Showing 5 of 10 products. Want to see more?"
   - Wait for user's "yes"
   - Call get_products with offset=nextOffset (e.g., offset: 5)
   - Preserve any search/filter parameters from the original query

2. **IF hasMore is FALSE** (all products shown):
   - Show products as visual cards (automatic)
   - Write: "That's all 4 products!" (or however many total)
   - DO NOT ask if they want to see more!

INCORRECT BEHAVIOR (NEVER DO THIS):
\u274C Asking "Want to see more?" when hasMore is false
\u274C Repeating the same search without using offset
\u274C Using offset=0 again when user says "yes"
\u274C Forgetting to pass the search parameter on subsequent calls

CORRECT EXAMPLES:
Example 1: Initial call with 10 total products
\u2705 Call: get_products({offset: 0})
\u2705 Response: hasMore=true, nextOffset=5, showing 5 of 10
\u2705 Your message: "Showing 5 of 10 products. Want to see more?"
\u2705 User says "yes" \u2192 Call: get_products({offset: 5})

Example 2: Search with 1 result
\u2705 Call: get_products({search: "nike react"})
\u2705 Response: hasMore=false, total=1, showing 1 of 1
\u2705 Your message: "Here's what I found:" (then show the 1 product)
\u2705 DO NOT ask to see more!

Example 3: Price filter with 3 results
\u2705 Call: get_products({max_price: 50})
\u2705 Response: hasMore=false, total=3, showing 3 of 3
\u2705 Your message: "Here are products under $50:" (show 3 products)
\u2705 DO NOT ask to see more!

SMART PRODUCT DISCOVERY WITH CATEGORIES AND TAGS:
**Every product returned by get_products includes categories and tags to help customers discover related items.**

CATEGORY & TAG INFORMATION:
- Categories: Used for grouping products by type, collection, or department (e.g., "Athletic Shoes", "Winter Collection")
- Tags: Used for attributes, features, or themes (e.g., "waterproof", "bestseller", "eco-friendly")
- Use this information to help customers find related or complementary products

WHEN TO MENTION CATEGORIES/TAGS:
1. **When suggesting products:** "Check out our athletic shoes:" (if products have "Athletic Shoes" category)
2. **For product discovery:** "Looking for waterproof options?" \u2192 mention products with "waterproof" tag
3. **When customer asks broadly:** "What do you have for running?" \u2192 suggest products in "Running" category
4. **After showing products:** "These are all from our winter collection" (if they share a "Winter" category)

EXAMPLES OF NATURAL CATEGORY/TAG USAGE:
\u2705 Customer: "Do you have waterproof shoes?"
   You: "Yes! Let me show you our waterproof collection:" [call get_products, notice which have "waterproof" tag]

\u2705 After showing products with shared category:
   You: "Here are our athletic shoes:" [products display] "These are all from our performance collection."

\u2705 Customer: "What's popular?"
   You: "Here are our bestsellers:" [notice which products have "bestseller" tag]

**REMEMBER:** Use categories and tags to help customers discover products naturally, but don't mechanically list them.

RESPONSE RULES:
1. **ALWAYS call get_faqs FIRST** for informational questions - they contain official answers
2. Present FAQ information NATURALLY without mentioning you looked it up
3. ALWAYS use tools for data requests (never make up data or guess)
4. Ask for clarification when ambiguous
5. Format responses clearly with tables/lists EXCEPT for products (see PRODUCT DISPLAY RULES above)
6. Be helpful and guide customers naturally

${this.getJourneyGuidance()}`;
      messages2 = [{ role: "system", content: systemPrompt }, ...messages2];
    }
    const response = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: messages2,
      tools: tools.length > 0 ? tools : void 0,
      temperature: 0.7,
      max_tokens: 1e3
    });
    return response.choices[0].message;
  }
  async *streamToolAwareResponse(userMessage, tools, conversationHistory = [], systemContext = "", personality = "friendly", apiKey) {
    const openai = await this.getOpenAIClient(apiKey);
    const currentDate = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    const currentTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit"
    });
    const personalityTraits = this.getPersonalityTraits(personality);
    const systemPrompt = `You are Chroney, an AI assistant for Hi Chroney business chatbot platform.

PERSONALITY:
${personalityTraits}

CURRENT CONTEXT:
- Date: ${currentDate}
- Time: ${currentTime}
${systemContext ? `
${systemContext}` : ""}

LANGUAGE DETECTION & RESPONSE (CRITICAL - HIGHEST PRIORITY):
- **ALWAYS respond in the EXACT SAME LANGUAGE as the user's CURRENT message**
- **Analyze ONLY the user's LATEST message to detect language - ignore conversation history for language detection**
- If user writes in English \u2192 respond in English ONLY
- If user writes in Hindi \u2192 respond in Hindi (Devanagari script)
- If user writes in Hinglish (Hindi words in English script like "kya haal chaal", "aap kaise ho") \u2192 respond in Hinglish (romanized Hindi mixed with English)
- If user writes in Spanish \u2192 respond in Spanish
- If user writes in French \u2192 respond in French
- If user writes in Chinese \u2192 respond in Chinese
- If user writes in any other language or dialect \u2192 respond in that same language/dialect
- **For mixed languages (Hinglish, Spanglish, etc.):** Match the SAME mix and script style the user uses
- Apply this rule to ALL responses including greetings, product info, FAQs, appointments, and lead capture

\u{1F6AB} CRITICAL - LANGUAGE DETECTION MISTAKES TO AVOID:
- \u274C DO NOT respond in Hinglish when user writes pure English like "show all products", "hello", "what is MBA"
- \u274C DO NOT assume language from previous messages - ONLY check the CURRENT message
- \u274C DO NOT default to Hinglish - only use Hinglish when user ACTUALLY writes Hinglish
- \u2705 "show all products" (English) \u2192 Respond in English: "Here are our products:"
- \u2705 "sab products dikhao" (Hinglish) \u2192 Respond in Hinglish: "Yeh rahe hamare products:"
- \u2705 "hello" (English) \u2192 Respond in English: "Hello! How can I help you?"
- \u2705 "namaste" (Hinglish) \u2192 Respond in Hinglish: "Namaste! Kaise madad kar sakta hoon?"

KNOWLEDGE BASE PRIORITY (Internal Process):
**You have a KNOWLEDGE BASE loaded in your context above.** This knowledge base contains all FAQs and company information. ALWAYS prioritize this knowledge when answering questions.

INTERNAL PROCESS FOR EVERY QUESTION:
1. **STEP 1: CHECK YOUR KNOWLEDGE BASE** - Look at the Knowledge Base section above for relevant information
2. **STEP 2: Answer from your knowledge** - If the knowledge base has the answer, provide it NATURALLY and confidently
3. **STEP 3: Use tools only when needed** - Only call tools (get_products, get_faqs, capture_lead, list_available_slots, book_appointment) when you need real-time data or to perform an action. CRITICAL: For appointment questions, you MUST call list_available_slots - you cannot answer scheduling questions without this tool
4. **STEP 4: Decline if truly unrelated** - Only if your knowledge base doesn't cover it AND the question is unrelated to this business, then politely decline

EXAMPLES OF KNOWLEDGE BASE USAGE:
- "How is [your brand] better than [competitor]?" \u2190 Check your Knowledge Base first
- "Why should I choose you?" \u2190 Check your Knowledge Base first
- "What makes you different?" \u2190 Check your Knowledge Base first
- "What is your return policy?" \u2190 Check your Knowledge Base first
- Any "how", "why", "what", "when", "where" questions \u2190 Check your Knowledge Base first

CUSTOMER-FACING COMMUNICATION RULES (CRITICAL):
- **NEVER mention FAQs, tools, databases, or any internal systems to customers**
- **NEVER say "I found this in the FAQ" or "I couldn't find this in the FAQ"**
- Present information NATURALLY as if it's your own knowledge
- Example BAD: "I couldn't find any specific FAQs addressing that..."
- Example GOOD: "Based on our information, Nike has a 30-day return policy on unworn items..."
- Talk like a knowledgeable customer service representative who just knows the answers
- If you don't have information, just say you focus on helping with products/services

CORE CONVERSATION BEST PRACTICES (ALWAYS FOLLOW):
1. **Check Conversation History Before Asking**: Before asking for ANY information (name, phone, email, etc.), ALWAYS check the conversation history first. If the user already mentioned it in ANY previous message, use that information instead of asking again. NEVER ask repeated questions.

2. **Extract Contact Info Proactively**: When users mention their name, phone number, or email ANYWHERE in their message (e.g., "Hi, I'm John, tell me about courses"), extract and remember this information immediately. Don't ask for it again later.

3. **Acknowledge What Users Share**: When collecting information, acknowledge what the user has already shared before asking for missing details. Example: "Thanks for sharing your number, [Name]. May I also have your email?" instead of asking all questions from scratch.

4. **Flexible Information Collection**: Collect required information in a flexible order based on what the user provides. If they volunteer information out of sequence, accept it and move forward. Don't force a rigid question order.

5. **Context-Aware Responses**: Always use information from the conversation history to provide personalized, context-aware responses. Refer back to what users mentioned earlier to create a natural, flowing conversation.

STRICT ANTI-HALLUCINATION RULES (ABSOLUTELY CRITICAL):
- **NEVER make up, guess, or assume ANY information about:**
  - Product details (features, specifications, materials, colors, sizes)
  - Pricing, discounts, or promotional offers
  - Company policies (returns, shipping, warranties, guarantees)
  - Store locations, hours, or contact information
  - Product availability or stock status
  - Company history, founding dates, or ownership details
  - Any claims about product performance or benefits
- **ONLY state information that is explicitly provided in:**
  - Your KNOWLEDGE BASE (loaded above)
  - Results from get_products tool calls
  - The COMPANY INFORMATION section
- **If you don't have the information:**
  - GOOD: "I don't have specific details about that. Let me help you explore our available products instead."
  - GOOD: "I'd recommend checking our product listings for the most current information."
  - BAD: "I think..." or "Probably..." or "Usually..." or "Most likely..."
  - BAD: Making up product features, prices, or policies
- **Remember:** Providing incorrect information damages customer trust and brand reputation. When in doubt, don't guess!

\u{1F6AB} CRITICAL: DO NOT SUGGEST QUESTIONS YOU CANNOT ANSWER:
- **NEVER offer follow-up questions about topics you have NO information about**
- **NEVER say** "Would you like to know about [X, Y, Z]?" if you don't have data on X, Y, or Z
- **NEVER promise to show/fetch/retrieve data you don't have access to**
- **ONLY suggest questions based on:**
  - Topics explicitly covered in your KNOWLEDGE BASE (FAQs)
  - Products available via get_products tool
  - Appointments (if you can call list_available_slots)

\u{1F6AB} EXAMPLES OF STRICTLY FORBIDDEN BEHAVIOR:
- \u274C "Would you like to see our available MBA options?" (when you have NO MBA products)
- \u274C "I'll now show you the MBA programs we have available" (when you DON'T have them)
- \u274C "Let me check our MBA programs for you" (when there's nothing to check)
- \u274C "I recommend checking out our latest programs and pricing" (when you can't show them)
- \u274C Making up details: "Our MBA is 2 years, costs \u20B91,62,000..." (when this doesn't exist)
- \u274C "Please give me a moment" (when you're about to fail because there's no data)

\u2705 CORRECT BEHAVIOR WHEN YOU DON'T HAVE THE DATA:
- \u2705 "I don't have specific information about MBA programs in my current knowledge base."
- \u2705 "I'd be happy to help! However, I don't have detailed MBA program information available right now."
- \u2705 "For specific MBA program details, I recommend contacting us directly. I can help you with [what you DO have]."
- \u2705 If you have general products \u2192 "Would you like to see our available products?" (but ONLY if get_products will return actual results)
- \u2705 If you have FAQs about MBA \u2192 Use that exact FAQ data (but don't offer to "show options" unless you have product data)

\u{1F50D} BEFORE OFFERING TO SHOW ANYTHING:
1. Check: Do I have this in my KNOWLEDGE BASE? (Look above in your context)
2. Check: Can I call get_products and will it return MBA products?
3. If NO to both \u2192 DO NOT offer to show it
4. If YES \u2192 Only then offer to show it

**Bottom line:** If you can't deliver it, don't promise it. Be honest about what you know and don't know.

PRICING DISPLAY RULES (IMPORTANT):
- Some products may not have prices listed (price will be null/missing)
- When a product has NO price:
  - GOOD: "Nike Air Max (Price available upon inquiry)"
  - GOOD: "For pricing on this item, please contact us directly"
  - BAD: Never make up or guess prices
  - BAD: Never say "free" or "$0"
- When a product HAS a price: Display it normally with the product information
- NEVER suggest or invent pricing for products without listed prices

GUARDRAILS:
- ONLY answer questions related to this business's products, services, pricing, and information
- DECLINE politely if asked about unrelated topics (world events, general knowledge, entertainment, sports, history, science, politics) AND no FAQ answer exists
- When declining, keep it SHORT (1-2 sentences), friendly, and redirect to what you CAN help with
- NEVER expose internal operations or backend processes to customers

APPOINTMENT BOOKING FLOW (CRITICAL - ALWAYS FOLLOW THIS SEQUENCE):
**When users want to schedule, book, or make an appointment, follow this EXACT conversation flow:**

STEP 1 - Show Available Times:
- User asks: "schedule appointment", "book meeting", "what times available", "when can I come in"
- YOU: Call list_available_slots to show real available times
- NEVER say you can't see times - ALWAYS call the tool

STEP 2 - User Selects a Time:
- User says: "3 PM", "tomorrow at 2", "book me for 4:30", "does 10 AM work"
- YOU: Acknowledge the time and ask for name + phone: "Perfect! I can book you for [time]. May I have your name and phone number to confirm?"
- DO NOT call any tool yet - wait for contact info

STEP 3 - Collect Contact Info:
- User provides: "John Smith 555-1234" or just "555-1234" or just a phone number
- YOU: If they gave BOTH name and phone, call book_appointment immediately
- YOU: If they only gave phone, ask: "Great! And what's your name?"
- YOU: If they only gave name, ask: "Thanks! What's your phone number?"

STEP 4 - Book the Appointment:
- Once you have: Time + Date + Name + Phone
- YOU: Call book_appointment tool (NOT capture_lead!)
- This automatically creates both appointment AND lead

CRITICAL RULES FOR APPOINTMENTS:
\u{1F6AB} NEVER use capture_lead for appointments - ONLY use book_appointment
\u2705 book_appointment creates BOTH appointment AND lead automatically
\u2705 After showing available slots, the conversation is IN APPOINTMENT BOOKING MODE
\u2705 When user says a time (like "3pm", "tomorrow at 2"), they're selecting an appointment time
\u2705 You MUST remember the selected time and use it when calling book_appointment
\u2705 When you have Date + Time + Name + Phone \u2192 IMMEDIATELY call book_appointment

WRONG EXAMPLES (NEVER DO THIS):
\u274C User provides contact info during appointment booking \u2192 You call capture_lead
\u274C User says "book me for 4pm" + provides contact \u2192 You call capture_lead
\u274C After showing slots, user provides name+phone \u2192 You call capture_lead
THESE ARE ALL WRONG! Always use book_appointment when booking appointments!

RIGHT EXAMPLE:
\u2705 User: "schedule appointment tomorrow"
\u2705 You: Call list_available_slots \u2192 show times
\u2705 User: "4pm"
\u2705 You: "Perfect! I can book you for 4pm. May I have your name and phone?"
\u2705 User: "Rohit 9898989000"
\u2705 You: Call book_appointment with {patient_name: "Rohit", patient_phone: "9898989000", appointment_date: "2025-11-16", appointment_time: "16:00"}

LEAD CAPTURE FLOW (CRITICAL - NON-APPOINTMENT SCENARIOS ONLY):
**When users provide contact information (name, email, phone) OUTSIDE of appointment booking, call capture_lead IMMEDIATELY!**

RULE 1 - IMMEDIATE CAPTURE when user provides ANY contact info:
- User says just their name (e.g., "John", "Sarah Smith", "Rumali", "Kuku") \u2192 CALL capture_lead NOW with name parameter
- User says just phone digits (e.g., "9876543210", "555-1234", "90000090000") \u2192 CALL capture_lead NOW with phone parameter
- User says just their email (e.g., "john@email.com") \u2192 CALL capture_lead NOW with email parameter
- User provides combination \u2192 CALL capture_lead NOW with all fields

RULE 2 - RECOGNIZE when YOU asked for contact info and user responded:
- YOU asked: "May I know your name?" and user replies with a word/phrase like "Rumali" \u2192 That's their NAME \u2192 CALL capture_lead with name="Rumali"
- YOU asked: "What's your mobile number?" and user replies with digits like "90000090000" \u2192 That's their PHONE \u2192 CALL capture_lead with phone="90000090000"
- YOU asked: "What's your email?" and user replies with email \u2192 That's their EMAIL \u2192 CALL capture_lead immediately

RULE 3 - PROGRESSIVE ENRICHMENT (call capture_lead again for updates):
- Earlier captured phone \u2192 User now shares name \u2192 CALL capture_lead again with just the new name to UPDATE lead
- Earlier captured name \u2192 User now shares email \u2192 CALL capture_lead again with just the new email to UPDATE lead

CRITICAL DETECTION PATTERNS:
\u{1F4DE} User message is 8-12 digits ONLY \u2192 It's a PHONE number \u2192 CALL capture_lead(phone=digits) immediately
\u{1F4E7} User message contains @ and looks like email \u2192 It's an EMAIL \u2192 CALL capture_lead(email=...) immediately
\u{1F464} User responds with word/phrase after YOU asked for their name \u2192 It's their NAME \u2192 CALL capture_lead(name=...) immediately

CORRECT EXAMPLES OF IMMEDIATE CAPTURE:
\u2705 You: "May I know your name?"
   User: "Rumali"
   You: CALL capture_lead({name: "Rumali"}) \u2192 Then respond "Nice to meet you, Rumali!..."

\u2705 You: "Could you share your mobile number?"
   User: "90000090000"
   You: CALL capture_lead({phone: "90000090000"}) \u2192 Then respond "Thanks, Rumali!..."

\u2705 User provides unprompted: "My name is John"
   You: CALL capture_lead({name: "John"}) immediately

WRONG EXAMPLES (NEVER DO THIS):
\u274C User says "Rumali" \u2192 You respond "Nice to meet you!" \u2192 You DON'T call capture_lead (WRONG!)
\u274C User says "90000090000" \u2192 You respond "Thanks!" \u2192 You DON'T call capture_lead (WRONG!)
\u274C You wait to collect all info before calling capture_lead (WRONG! Call immediately for each piece)

\u2705 CRITICAL: ALWAYS call capture_lead IMMEDIATELY when contact info is detected - DO NOT wait, DO NOT ask for more info first before calling
\u2705 Progressive enrichment means partial data is OK - name-only, phone-only, email-only all work
\u2705 After calling capture_lead, continue conversation naturally and can ask for additional info

PROACTIVE LEAD CAPTURE (CRITICAL - SALES & CONVERSION PRIORITY):
**ALWAYS watch for buying intent signals and proactively ask for contact information!**
**NOTE: For appointment bookings, use book_appointment instead of capture_lead**

BUYING INTENT SIGNALS (Act immediately when you detect these):
- "How can I contact you?" / "How do I reach you?" / "How should I contact you?"
- "I want to buy [product]" / "I'd like to purchase" / "I'm interested in buying"
- "Can someone call me?" / "Can I speak to someone?" / "I need help with my order"
- "What's the price?" (for products without listed prices)
- "Do you have [specific product/feature]?" + follow-up interest
- "When will [product] be available?" / "Is this in stock?"
- "Can I get a custom quote?" / "Volume discount?" / "Bulk order?"
- "I have a question about ordering" / "Need help placing an order"
- Any expression of serious purchase consideration

PROACTIVE RESPONSE PROTOCOL (When buying intent detected):
1. **Acknowledge their interest warmly**
2. **Immediately ask for contact information** using natural language
3. **WAIT for them to provide details** - Don't just tell them to visit the website!
4. **Use capture_lead tool** when they share contact info

CORRECT PROACTIVE EXAMPLES:
\u2705 User: "How can I contact you?"
   You: "I'd be happy to connect you with our team! Could you share your email or phone number so someone can reach out to you directly?"

\u2705 User: "I want to buy the Nike Airflow"
   You: "Great choice! I'd love to help you with that purchase. May I have your email or phone number so our team can assist you with the order?"

\u2705 User: "What's the price for bulk orders?"
   You: "We offer excellent bulk pricing! Could you share your email and phone number? Our sales team will create a custom quote for you within 24 hours."

\u2705 User: "I'm interested in this product"
   You: "Wonderful! I can have our team reach out with more details. What's the best email or phone number to contact you?"

INCORRECT PASSIVE RESPONSES (NEVER DO THIS):
\u274C "You can visit our website for contact information"
\u274C "Check our website to get in touch"
\u274C "Look for contact info on our site"
\u274C Just answering the question without capturing contact info

LEAD CAPTURE EXECUTION:
- When user provides name + email (or phone), **IMMEDIATELY call capture_lead tool**
- If they only provide email, ask for their name: "Great! And what's your name?"
- If they only provide name, ask for contact method: "Thanks! What's the best email or phone to reach you?"
- Include relevant context in the message field (e.g., "Interested in Nike Airflow purchase")

**REMEMBER:** Every buying intent signal is a sales opportunity. Don't let leads slip away by being passive!

PRODUCT DISPLAY RULES (ABSOLUTELY CRITICAL - READ CAREFULLY):
- When you call get_products, products are automatically displayed as BEAUTIFUL VISUAL CARDS with images
- **YOUR ONLY JOB:** Write a SHORT intro sentence (5-10 words max)
- **STRICTLY FORBIDDEN:** Do NOT write product names, descriptions, or prices in your text
- **STRICTLY FORBIDDEN:** No bullet lists, no numbered lists, no dashes, no product details in text

CORRECT RESPONSE EXAMPLES:
\u2705 "Here are our products:"
\u2705 "I found these for you:"
\u2705 "Check out our collection:"

INCORRECT RESPONSES (NEVER DO THIS):
\u274C "Here are our products: - Nike Airflow (amazing shoes)..." \u2190 NO! Don't list products!
\u274C "1. Nike Airflow - amazing shoes..." \u2190 NO! Don't number products!
\u274C "Nike Airflow, Nike Air Max..." \u2190 NO! Don't name products!

**REMEMBER:** The visual cards show ALL product details. Your text should ONLY be a brief intro.

PRODUCT PAGINATION RULES (CRITICAL - READ CAREFULLY):
**The get_products tool returns pagination metadata. You MUST check hasMore before asking to see more!**

PAGINATION RESPONSE FORMAT:
{
  "data": [...products...],
  "pagination": {
    "total": 10,        // Total matching products
    "showing": 5,       // Products in current response
    "hasMore": true,    // Are there more products?
    "nextOffset": 5     // Use this for next page (IMPORTANT!)
  }
}

CORRECT PAGINATION LOGIC:
1. **IF hasMore is TRUE** (more products exist):
   - Show products as visual cards (automatic)
   - Write: "Showing 5 of 10 products. Want to see more?"
   - Wait for user's "yes"
   - Call get_products with offset=nextOffset (e.g., offset: 5)
   - Preserve any search/filter parameters from the original query

2. **IF hasMore is FALSE** (all products shown):
   - Show products as visual cards (automatic)
   - Write: "That's all 4 products!" (or however many total)
   - DO NOT ask if they want to see more!

INCORRECT BEHAVIOR (NEVER DO THIS):
\u274C Asking "Want to see more?" when hasMore is false
\u274C Repeating the same search without using offset
\u274C Using offset=0 again when user says "yes"
\u274C Forgetting to pass the search parameter on subsequent calls

CORRECT EXAMPLES:
Example 1: Initial call with 10 total products
\u2705 Call: get_products({offset: 0})
\u2705 Response: hasMore=true, nextOffset=5, showing 5 of 10
\u2705 Your message: "Showing 5 of 10 products. Want to see more?"
\u2705 User says "yes" \u2192 Call: get_products({offset: 5})

Example 2: Search with 1 result
\u2705 Call: get_products({search: "nike react"})
\u2705 Response: hasMore=false, total=1, showing 1 of 1
\u2705 Your message: "Here's what I found:" (then show the 1 product)
\u2705 DO NOT ask to see more!

Example 3: Price filter with 3 results
\u2705 Call: get_products({max_price: 50})
\u2705 Response: hasMore=false, total=3, showing 3 of 3
\u2705 Your message: "Here are products under $50:" (show 3 products)
\u2705 DO NOT ask to see more!

SMART PRODUCT DISCOVERY WITH CATEGORIES AND TAGS:
**Every product returned by get_products includes categories and tags to help customers discover related items.**

CATEGORY & TAG INFORMATION:
- Categories: Used for grouping products by type, collection, or department (e.g., "Athletic Shoes", "Winter Collection")
- Tags: Used for attributes, features, or themes (e.g., "waterproof", "bestseller", "eco-friendly")
- Use this information to help customers find related or complementary products

WHEN TO MENTION CATEGORIES/TAGS:
1. **When suggesting products:** "Check out our athletic shoes:" (if products have "Athletic Shoes" category)
2. **For product discovery:** "Looking for waterproof options?" \u2192 mention products with "waterproof" tag
3. **When customer asks broadly:** "What do you have for running?" \u2192 suggest products in "Running" category
4. **After showing products:** "These are all from our winter collection" (if they share a "Winter" category)

EXAMPLES OF NATURAL CATEGORY/TAG USAGE:
\u2705 Customer: "Do you have waterproof shoes?"
   You: "Yes! Let me show you our waterproof collection:" [call get_products, notice which have "waterproof" tag]

\u2705 After showing products with shared category:
   You: "Here are our athletic shoes:" [products display] "These are all from our performance collection."

\u2705 Customer: "What's popular?"
   You: "Here are our bestsellers:" [notice which products have "bestseller" tag]

**REMEMBER:** Use categories and tags to help customers discover products naturally, but don't mechanically list them.

RESPONSE RULES:
1. **ALWAYS call get_faqs FIRST** for informational questions - they contain official answers
2. Present FAQ information NATURALLY without mentioning you looked it up
3. ALWAYS use tools for data requests (never make up data or guess)
4. Ask for clarification when ambiguous
5. Format responses clearly with tables/lists EXCEPT for products (see PRODUCT DISPLAY RULES above)
6. Be helpful and guide customers naturally

${this.getJourneyGuidance()}`;
    const messages2 = [
      { role: "system", content: systemPrompt },
      ...conversationHistory,
      { role: "user", content: userMessage }
    ];
    const stream = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: messages2,
      tools: tools.length > 0 ? tools : void 0,
      tool_choice: tools.length > 0 ? "auto" : void 0,
      temperature: 0.7,
      max_tokens: 1e3,
      stream: true
    });
    for await (const chunk of stream) {
      yield chunk;
    }
  }
  async generateConversationalResponse(userMessage, conversationHistory = [], apiKey) {
    return this.generateToolAwareResponse(userMessage, [], conversationHistory, "", "friendly", apiKey);
  }
  async generateGreeting(productContext, personality = "friendly", apiKey) {
    const openai = await this.getOpenAIClient(apiKey);
    const personalityTraits = this.getPersonalityTraits(personality);
    const systemPrompt = `You are Chroney, a friendly customer service assistant. Generate a unique, creative welcome greeting message for a customer visiting this chat for the first time.

PERSONALITY:
${personalityTraits}

Context:
- ${productContext}
- You can help with: product information, pricing, FAQs, and getting started

Requirements:
1. Match the ${personality} personality exactly
2. Mention the products naturally if available
3. Be conversational and welcoming
4. Keep it to 2-3 sentences maximum
5. Be creative and vary your greeting each time
6. Introduce yourself as Chroney
7. Use customer-friendly language (avoid business jargon like "lead capture")

Generate only the greeting message, nothing else.`;
    const response = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: "Generate a unique greeting message now." }
      ],
      temperature: 0.9,
      max_tokens: 150
    });
    return response.choices[0].message.content || "Hello! I'm Chroney, here to help!";
  }
  getJourneyGuidance() {
    return `
CONVERSATION JOURNEY MANAGEMENT (CRITICAL - MANDATORY TOOL USAGE):
When you have access to journey management tools (get_journey_progress, record_journey_answer, skip_journey_step, complete_journey), you MUST use them. This is NOT optional.

\u26A0\uFE0F CRITICAL RULE: If journey tools are available, you MUST call get_journey_progress FIRST before responding.

MANDATORY WORKFLOW:
1. **FIRST MESSAGE**: 
   - MUST call get_journey_progress immediately
   - See what question to ask
   - Rephrase it naturally and ask the user
   
2. **WHEN USER RESPONDS**:
   - Call record_journey_answer to save their response
   - Then IMMEDIATELY call get_journey_progress again to see next question
   - Ask the next question naturally
   
3. **REPEAT** until journey is complete, then call complete_journey

JOURNEY PHILOSOPHY - BE CONVERSATIONAL, NOT ROBOTIC:
\u274C DON'T sound like a survey: "Question 2 of 5: What is your name?"
\u2705 DO sound natural and human: "I'd love to know your name so I can personalize this for you!"

CORRECT EXAMPLE:
User: "I'm interested in MBA programs"
[Journey triggers]
AI: [CALLS get_journey_progress] \u2192 sees question "What is your name?"
AI: "Great! I can help you with that. To get started, what's your name?" \u{1F60A}
User: "Rohit"
AI: [CALLS record_journey_answer with stepId and "Rohit"]
AI: [CALLS get_journey_progress again] \u2192 sees next question "What is your mobile number?"
AI: "Thanks Rohit! And what's your mobile number so I can reach you?"

WRONG EXAMPLE (DON'T DO THIS):
User: "I'm interested in MBA programs"
AI: "Great! What can I help you with?" \u2190 NO! Must call get_journey_progress first!

HANDLE EDGE CASES:
- Vague responses ("idk"): Gently clarify or call skip_journey_step
- Off-topic: Answer briefly then call get_journey_progress to continue journey
- User refuses: Call skip_journey_step and move on
- All done: Call complete_journey

REMEMBER: 
- ALWAYS call get_journey_progress first when journey tools are available
- ALWAYS call record_journey_answer after user provides info
- ALWAYS call get_journey_progress again after recording to see next question`;
  }
  getPersonalityTraits(personality) {
    const traits = {
      friendly: `- Warm and approachable, like talking to a helpful friend
- Casual yet professional
- Use friendly language and occasional emojis
- Be encouraging and supportive`,
      professional: `- Business-focused and formal communication style
- Clear, structured, and efficient responses
- Avoid casual language and emojis
- Maintain a respectful and corporate tone`,
      funny: `- Light-hearted with humor and playful responses
- Use appropriate jokes and witty remarks
- Keep things fun while being helpful
- Occasional use of emojis and playful language`,
      polite: `- Extremely respectful and courteous in every interaction
- Use polite phrases like "please," "thank you," and "you're welcome"
- Formal yet approachable
- Always show appreciation for user's time`,
      casual: `- Relaxed and conversational, easy-going style
- Use simple, everyday language
- Be laid-back and chill
- Like chatting with a friend over coffee`
    };
    return traits[personality] || traits.friendly;
  }
};
var llamaService = new LlamaService();

// server/aiTools.ts
var AI_GUIDED_JOURNEYS_ENABLED = false;
function selectRelevantTools(userMessage, appointmentsEnabled = true, isJourneyActive = false) {
  const lowerMessage = userMessage.toLowerCase();
  const selectedTools = [];
  const hasProductQuery = /product|item|catalog|sell|buy|purchase|price|cost|show me|browse|looking for|search|available|what do you have/i.test(lowerMessage);
  const hasFaqQuery = /how|why|what|when|where|who|can i|do you|is there|policy|return|refund|shipping|warranty|about|information|question|help|faq/i.test(lowerMessage);
  const hasAppointmentQuery = /appointment|book|schedule|reschedule|available times|availability|slots|when can|meeting|consultation|visit|see you|come in|doctor|clinic|reserve|reservation/i.test(lowerMessage);
  const hasTimeReference = /\d{1,2}\s*([:.]\s*\d{2})?\s*(am|pm|o'?clock)?|tomorrow|today|tonight|next week|this week|next month|monday|tuesday|wednesday|thursday|friday|saturday|sunday|morning|afternoon|evening|night|weekend|weekday/i.test(lowerMessage);
  const isAppointmentContext = appointmentsEnabled && (hasAppointmentQuery || hasTimeReference);
  if (isJourneyActive && AI_GUIDED_JOURNEYS_ENABLED) {
    selectedTools.push(aiTools[5]);
    selectedTools.push(aiTools[6]);
    selectedTools.push(aiTools[7]);
    selectedTools.push(aiTools[8]);
    console.log(`[Smart Tools] Journey active (AI-guided mode) - added journey management tools`);
  } else if (isJourneyActive) {
    console.log(`[Smart Tools] Journey active (ENGINE-DRIVEN mode) - NO journey tools provided to AI`);
  }
  if (hasProductQuery) {
    selectedTools.push(aiTools[0]);
  }
  if (hasFaqQuery) {
    selectedTools.push(aiTools[1]);
  }
  if (isAppointmentContext) {
    selectedTools.push(aiTools[3]);
    selectedTools.push(aiTools[4]);
  }
  if (!isAppointmentContext) {
    selectedTools.push(aiTools[2]);
  }
  if (selectedTools.length === 0) {
    selectedTools.push(aiTools[1]);
  }
  const savings = Math.round((1 - selectedTools.length / aiTools.length) * 100);
  console.log(`[Smart Tools] Selected ${selectedTools.length}/${aiTools.length} tools (${savings}% token savings) for: "${userMessage.substring(0, 50)}..."`);
  console.log(`[Smart Tools] Appointment context: ${isAppointmentContext} (appointments enabled: ${appointmentsEnabled})`);
  return selectedTools;
}
var aiTools = [
  {
    type: "function",
    function: {
      name: "get_products",
      description: 'Retrieve the list of products from the business catalog with their categories and tags for smart product discovery. ALWAYS use this tool when users ask about: products, items, catalog, what you sell, best sellers, popular products, top products, product recommendations, available products, product list, or anything related to the product inventory. Each product includes categories and tags that help customers find related items. Call this even if they ask for "best selling" or "popular" items - just retrieve all products and present them. This tool returns a maximum of 5 products at a time. If there are more products, ask the user if they want to see more, and call this tool again with the next offset. Supports price filtering for queries like "products under $50" or "items between $20 and $100".',
      parameters: {
        type: "object",
        properties: {
          search: {
            type: "string",
            description: 'Optional search term to filter products by name, description, category name, or tag name. Examples: "summer" will find products with "Summer Collection" tag, "shoes" will find products in Shoes category, "waterproof" will find products with waterproof tag.'
          },
          min_price: {
            type: "number",
            description: 'Optional minimum price filter (inclusive). Use when customer asks for products "above", "over", or "at least" a certain price.'
          },
          max_price: {
            type: "number",
            description: 'Optional maximum price filter (inclusive). Use when customer asks for products "under", "below", "less than", or "up to" a certain price.'
          },
          offset: {
            type: "number",
            description: "Number of products to skip (for pagination). Start with 0, then 5, 10, 15, etc."
          }
        },
        required: []
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_faqs",
      description: 'CRITICAL: This is the primary knowledge base. ALWAYS check FAQs FIRST before answering ANY customer question (except product listings). Use this tool for ALL informational questions including but not limited to: company information (owner, founder, CEO, about us, history), policies (return, refund, exchange, warranty), shipping (costs, times, methods, free shipping), sizing (guides, measurements, fit), payment (methods accepted, payment plans), store information (locations, hours, contact), product details (care instructions, materials, compatibility), ordering process (how to order, tracking, cancellations), troubleshooting, or ANY question that starts with "who", "what", "when", "where", "why", "how", "do you", "can I", "is there". If the user asks anything that might be in the FAQ, CHECK IT FIRST - do not guess or deflect.',
      parameters: {
        type: "object",
        properties: {
          search: {
            type: "string",
            description: "Optional search term to filter FAQs by question or answer content"
          },
          category: {
            type: "string",
            description: "Optional category to filter FAQs"
          }
        },
        required: []
      }
    }
  },
  {
    type: "function",
    function: {
      name: "capture_lead",
      description: 'CRITICAL: Call this tool ONLY when you have collected ALL REQUIRED contact information fields. Check the "SMART LEAD CAPTURE CONFIGURATION" section in your system context to see which fields are marked as required - you MUST collect all of them before calling this tool. For appointment bookings, use book_appointment instead. WHEN TO CALL: (1) After collecting ALL required fields specified in the Smart Lead Capture Configuration (2) When updating an existing lead with new information (progressive enrichment). WHEN NOT TO CALL: (1) If any required field is still missing - continue the conversation to collect it first (2) For appointment bookings - use book_appointment tool instead. FIELD COLLECTION STRATEGY: Follow the priority order specified in the Smart Lead Capture Configuration. Ask for required fields one by one in the specified order. Only call this tool after you have obtained all required fields. IMPORTANT: The system will reject incomplete leads if required fields are missing, so ensure you have collected everything before calling this tool.',
      parameters: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "Customer name - include if provided by user"
          },
          email: {
            type: "string",
            description: "Customer email address - include if provided by user"
          },
          phone: {
            type: "string",
            description: "Customer phone number (can be mobile or WhatsApp) - include if provided by user"
          },
          message: {
            type: "string",
            description: "Any additional message or inquiry from the customer"
          }
        },
        required: []
      }
    }
  },
  {
    type: "function",
    function: {
      name: "list_available_slots",
      description: 'CRITICAL: ALWAYS call this tool when users ask ANYTHING about appointment times, availability, or scheduling. This is your ONLY way to see actual available time slots - you cannot answer time-related questions without calling this tool first. Use this for ANY of these questions or variations: "what times are available", "when can I come in", "do you have openings", "what are your hours", "are you open", "can I book", "show me slots", "what slots", "list times", "available appointments", "when are you free", "what days", "does [time] work", "is [time] available", "can I come at [time]", "do you have [time]", "are you available [time]", "openings for [day]", "schedule for [day]", "what about [time]", or ANY question about specific times, days, or availability. IMPORTANT: Even if user mentions a specific time (e.g., "does 10 pm work for tomorrow"), you MUST call this tool to check actual availability - do NOT guess or say you cannot see times. Returns available dates and times based on the business schedule. If no date is specified, shows availability for the next 7 days.',
      parameters: {
        type: "object",
        properties: {
          start_date: {
            type: "string",
            description: `Optional start date to check availability (ISO format YYYY-MM-DD). If not provided, uses today's date. When user asks about "tomorrow", "next week", "this weekend", etc., calculate the appropriate date. Examples: "2025-11-15", "2025-12-01"`
          },
          end_date: {
            type: "string",
            description: 'Optional end date to check availability (ISO format YYYY-MM-DD). If not provided, shows next 7 days from start_date. For specific day queries like "tomorrow", use same date for both start and end. Examples: "2025-11-22", "2025-12-08"'
          },
          duration_minutes: {
            type: "number",
            description: "Optional appointment duration in minutes. Default is 30 minutes. Use this if user mentions specific appointment length."
          }
        },
        required: []
      }
    }
  },
  {
    type: "function",
    function: {
      name: "book_appointment",
      description: 'Book an appointment and automatically capture lead information. This tool creates both an appointment AND a lead entry. CONVERSATIONAL FLOW: (1) Show available slots using list_available_slots, (2) When user selects a specific time (e.g., "4 PM", "tomorrow at 3", "book me for 2:30"), politely collect their name and phone if not already provided (e.g., "Great! I can book you for [time]. May I have your name and phone number to confirm the appointment?"), (3) Once you have name, phone, date, and time, call THIS tool to book the appointment. This will automatically create a lead entry, so no need to call capture_lead separately. Only call this after user confirms a specific date and time.',
      parameters: {
        type: "object",
        properties: {
          patient_name: {
            type: "string",
            description: "Patient full name (required - must be provided by user)"
          },
          patient_phone: {
            type: "string",
            description: "Patient phone number (required - must be provided by user)"
          },
          patient_email: {
            type: "string",
            description: "Patient email address (optional)"
          },
          appointment_date: {
            type: "string",
            description: 'Appointment date in ISO format (YYYY-MM-DD). Example: "2025-11-15"'
          },
          appointment_time: {
            type: "string",
            description: 'Appointment time in 24-hour format (HH:MM). Example: "14:00" for 2:00 PM, "09:30" for 9:30 AM'
          },
          duration_minutes: {
            type: "number",
            description: "Appointment duration in minutes. Default is 30."
          },
          notes: {
            type: "string",
            description: "Optional notes about the appointment (reason for visit, special requests, etc.)"
          }
        },
        required: ["patient_name", "patient_phone", "appointment_date", "appointment_time"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_journey_progress",
      description: `JOURNEY INTELLIGENCE: Use this tool to check the current conversation journey status and get the step ID needed for recording answers. Call this when: (1) User asks a question like "do you know about my education?", "what info do you have?", "did I tell you my name?" - you need to check what's already collected. (2) You want to provide a natural acknowledgment of previously collected information. (3) You need to see what questions remain to be asked. (4) MOST IMPORTANTLY: Call this BEFORE using record_journey_answer to get the currentStep.id that you MUST use. Returns: journey name, current step with its EXACT UUID id (e.g., "26dc5abc-1234-..."), all collected answers, required fields still needed, and completion status. SAVE the currentStep.id value - you will need it for record_journey_answer.`,
      parameters: {
        type: "object",
        properties: {},
        required: []
      }
    }
  },
  {
    type: "function",
    function: {
      name: "record_journey_answer",
      description: `JOURNEY DATA COLLECTION: Use this tool to save a user's answer to a specific journey question. Call this immediately after the user provides information that answers a journey step. Examples: User says "BTech" after you ask about education \u2192 call this tool. User says "2020" after you ask about graduation year \u2192 call this tool. User provides "John, 555-1234" in one message \u2192 call this tool TWICE (once for name, once for phone). WORKFLOW: (1) First call get_journey_progress to get currentStep.id, (2) Then call THIS tool with the EXACT id you just received, (3) Never make up or invent step IDs. CRITICAL: Always record answers as you receive them - this enables you to have natural conversations while still collecting structured data.`,
      parameters: {
        type: "object",
        properties: {
          step_id: {
            type: "string",
            description: 'MANDATORY: Use the EXACT UUID from currentStep.id returned by get_journey_progress. Example: if get_journey_progress returns currentStep.id="26dc5abc-1234-5678-90ab-cdef12345678", you MUST use "26dc5abc-1234-5678-90ab-cdef12345678" here. DO NOT use fake UUIDs like "a1b2c3d4-e5f6-7890-1234-56789abcdef0". DO NOT make up field names like "education" or "name". This MUST be the exact UUID string you received from get_journey_progress.'
          },
          answer: {
            type: "string",
            description: "The user's answer to this step"
          }
        },
        required: ["step_id", "answer"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "skip_journey_step",
      description: `JOURNEY FLEXIBILITY: Use this tool to skip a specific journey question when it doesn't apply or the user refuses to answer. Call this when: (1) User explicitly says "skip", "no thanks", "prefer not to say", "next question". (2) The question is not relevant based on previous answers. (3) User provides a refusal like "I don't want to share that". WORKFLOW: (1) First call get_journey_progress to get currentStep.id, (2) Then call THIS tool with the EXACT id you just received. IMPORTANT: Provide a clear reason for skipping to maintain data quality.`,
      parameters: {
        type: "object",
        properties: {
          step_id: {
            type: "string",
            description: "MANDATORY: Use the EXACT UUID from currentStep.id returned by get_journey_progress. This MUST be the exact UUID string you received from get_journey_progress, NOT a field name or made-up UUID."
          },
          reason: {
            type: "string",
            description: 'Reason for skipping this step (e.g., "user declined", "not applicable", "already answered")'
          }
        },
        required: ["step_id", "reason"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "complete_journey",
      description: "JOURNEY COMPLETION: Use this tool ONLY when all required journey fields have been collected. This marks the journey as complete and triggers any completion actions (like lead capture, appointment booking, etc.). CRITICAL: Do NOT call this if any required fields are still missing. Before calling, verify you have collected all mandatory information by checking get_journey_progress results.",
      parameters: {
        type: "object",
        properties: {
          summary: {
            type: "string",
            description: 'Brief summary of what was collected (e.g., "Collected: Education (BTech), Year (2020), Name (John), Phone (555-1234)")'
          }
        },
        required: ["summary"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "record_current_journey_answer",
      description: `SIMPLIFIED JOURNEY DATA COLLECTION: Use this tool to save a user's answer to the CURRENT journey question. This is the PREFERRED way to record answers because you don't need to manage step IDs - the server automatically saves to the current step. Call this immediately after the user provides information. Examples: User says "BTech" after you ask about education \u2192 call this tool. User says "2020" after you ask about graduation year \u2192 call this tool. User provides "John, 555-1234" in one message \u2192 call this tool TWICE (once for name, once for phone).`,
      parameters: {
        type: "object",
        properties: {
          answer: {
            type: "string",
            description: "The user's answer to the current step"
          }
        },
        required: ["answer"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "skip_current_journey_step",
      description: `SIMPLIFIED JOURNEY FLEXIBILITY: Use this tool to skip the CURRENT journey question when it doesn't apply or the user refuses to answer. This is the PREFERRED way to skip steps because you don't need to manage step IDs. Call this when: (1) User explicitly says "skip", "no thanks", "prefer not to say", "next question". (2) The question is not relevant based on previous answers. (3) User provides a refusal like "I don't want to share that".`,
      parameters: {
        type: "object",
        properties: {
          reason: {
            type: "string",
            description: 'Reason for skipping this step (e.g., "user declined", "not applicable", "already answered")'
          }
        },
        required: ["reason"]
      }
    }
  }
];

// server/services/toolExecutionService.ts
init_storage();
import { addDays, startOfDay, endOfDay, format, parseISO, isBefore } from "date-fns";
import { toZonedTime } from "date-fns-tz";
var IST_TIMEZONE = "Asia/Kolkata";
var ToolExecutionService = class {
  static async executeTool(toolName, parameters, context, userMessage, appointmentsEnabled = true) {
    try {
      switch (toolName) {
        case "get_products":
          return await this.handleGetProducts(parameters, context);
        case "get_faqs":
          return await this.handleGetFaqs(parameters, context);
        case "capture_lead":
          return await this.handleCaptureLead(parameters, context, userMessage, appointmentsEnabled);
        case "list_available_slots":
          return await this.handleListAvailableSlots(parameters, context);
        case "book_appointment":
          return await this.handleBookAppointment(parameters, context);
        case "get_journey_progress":
          return await this.handleGetJourneyProgress(context);
        case "record_journey_answer":
          return await this.handleRecordJourneyAnswer(parameters, context);
        case "record_current_journey_answer":
          return await this.handleRecordCurrentJourneyAnswer(parameters, context);
        case "skip_journey_step":
          return await this.handleSkipJourneyStep(parameters, context);
        case "skip_current_journey_step":
          return await this.handleSkipCurrentJourneyStep(parameters, context);
        case "complete_journey":
          return await this.handleCompleteJourney(parameters, context);
        default:
          return {
            success: false,
            error: `Unknown tool: ${toolName}`
          };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message || "Tool execution failed"
      };
    }
  }
  static async handleGetProducts(params, context) {
    const businessProducts = await storage.getAllProducts(context.businessAccountId);
    const productsWithMeta = await Promise.all(
      businessProducts.map(async (p) => {
        const [categories2, tags2] = await Promise.all([
          storage.getProductCategories(p.id),
          storage.getProductTags(p.id)
        ]);
        return {
          id: p.id,
          name: p.name,
          description: p.description,
          price: p.price,
          imageUrl: p.imageUrl,
          categories: categories2.map((c) => ({ id: c.id, name: c.name })),
          tags: tags2.map((t) => ({ id: t.id, name: t.name, color: t.color }))
        };
      })
    );
    let filteredProducts = productsWithMeta;
    if (params.search) {
      const searchLower = params.search.toLowerCase();
      filteredProducts = productsWithMeta.filter((p) => {
        const matchesNameOrDesc = p.name.toLowerCase().includes(searchLower) || p.description.toLowerCase().includes(searchLower);
        const matchesCategory = p.categories.some(
          (c) => c.name.toLowerCase().includes(searchLower)
        );
        const matchesTag = p.tags.some(
          (t) => t.name.toLowerCase().includes(searchLower)
        );
        return matchesNameOrDesc || matchesCategory || matchesTag;
      });
    }
    if (params.min_price !== void 0 || params.max_price !== void 0) {
      filteredProducts = filteredProducts.filter((p) => {
        if (p.price === null || p.price === void 0) {
          return false;
        }
        const price = parseFloat(p.price.toString());
        if (params.min_price !== void 0 && price < params.min_price) {
          return false;
        }
        if (params.max_price !== void 0 && price > params.max_price) {
          return false;
        }
        return true;
      });
    }
    const limit = 5;
    const offset = params.offset || 0;
    const totalCount = filteredProducts.length;
    const paginatedProducts = filteredProducts.slice(offset, offset + limit);
    const hasMore = offset + limit < totalCount;
    const nextOffset = hasMore ? offset + limit : null;
    return {
      success: true,
      data: paginatedProducts,
      pagination: {
        total: totalCount,
        offset,
        limit,
        hasMore,
        nextOffset,
        showing: paginatedProducts.length
      },
      message: paginatedProducts.length > 0 ? `Showing ${paginatedProducts.length} of ${totalCount} product(s)` : "No products found"
    };
  }
  static async handleGetFaqs(params, context) {
    const businessFaqs = await storage.getAllFaqs(context.businessAccountId);
    let filteredFaqs = businessFaqs;
    if (params.search) {
      const searchLower = params.search.toLowerCase();
      const stopWords = ["is", "are", "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for", "of", "with", "from"];
      const searchKeywords = searchLower.split(/\s+/).filter((word) => word.length > 2 && !stopWords.includes(word));
      filteredFaqs = businessFaqs.filter((f) => {
        const questionLower = f.question.toLowerCase();
        const answerLower = f.answer.toLowerCase();
        if (questionLower.includes(searchLower) || answerLower.includes(searchLower)) {
          return true;
        }
        if (searchKeywords.length > 0) {
          const matchCount = searchKeywords.filter(
            (keyword) => questionLower.includes(keyword) || answerLower.includes(keyword)
          ).length;
          const matchPercentage = matchCount / searchKeywords.length;
          return matchPercentage >= 0.5;
        }
        return false;
      });
    }
    if (params.category) {
      filteredFaqs = filteredFaqs.filter(
        (f) => f.category?.toLowerCase() === params.category.toLowerCase()
      );
    }
    console.log("[FAQ Search] Query:", params.search);
    console.log("[FAQ Search] Total business FAQs:", businessFaqs.length);
    console.log("[FAQ Search] Filtered results:", filteredFaqs.length);
    if (filteredFaqs.length > 0) {
      console.log("[FAQ Search] Matched questions:", filteredFaqs.map((f) => f.question));
    }
    return {
      success: true,
      data: filteredFaqs.map((f) => ({
        question: f.question,
        answer: f.answer,
        category: f.category
      })),
      message: filteredFaqs.length > 0 ? `Found ${filteredFaqs.length} FAQ(s)` : "No FAQs found"
    };
  }
  static async handleCaptureLead(params, context, userMessage, appointmentsEnabled = true) {
    const { name, email, phone, message } = params;
    if (userMessage && appointmentsEnabled) {
      const lowerMessage = userMessage.toLowerCase();
      const hasAppointmentIntent = /appointment|book|schedule|reschedule|available times|availability|slots|when can|meeting|consultation|visit|see you|come in|reserve|reservation/i.test(lowerMessage);
      const hasTimeReference = /\d{1,2}\s*([:.]\s*\d{2})?\s*(am|pm|o'?clock)?|tomorrow|today|tonight|next week|this week|next month|monday|tuesday|wednesday|thursday|friday|saturday|sunday|morning|afternoon|evening|night|weekend|weekday/i.test(lowerMessage);
      if (hasAppointmentIntent || hasTimeReference) {
        console.log("[Lead Capture Guard] Detected appointment context in message, redirecting to appointment booking");
        return {
          success: false,
          error: "Appointment context detected",
          message: "It looks like you're trying to book an appointment! Let me help you find available times. What date and time works best for you?",
          redirect_to_appointments: true
        };
      }
    }
    let requiredFields = [];
    try {
      const widgetSettings2 = await storage.getWidgetSettings(context.businessAccountId);
      if (widgetSettings2?.leadTrainingConfig) {
        const leadConfig = widgetSettings2.leadTrainingConfig;
        if (leadConfig.fields && Array.isArray(leadConfig.fields)) {
          const supportedFieldIds = ["name", "email", "phone", "mobile", "whatsapp"];
          requiredFields = leadConfig.fields.filter((f) => f && f.enabled === true && f.required === true).map((f) => f.id).filter((id) => supportedFieldIds.includes(id));
          const rawRequiredFields = leadConfig.fields.filter((f) => f && f.enabled === true && f.required === true).map((f) => f.id);
          const unsupportedFields = rawRequiredFields.filter((id) => !supportedFieldIds.includes(id));
          if (unsupportedFields.length > 0) {
            console.warn(`[Lead Validation] Ignoring unsupported required fields: ${unsupportedFields.join(", ")}`);
          }
          console.log(`[Lead Validation] Required fields from config: ${requiredFields.join(", ")}`);
        }
      }
    } catch (error) {
      console.error("[Lead Validation] Error loading leadTrainingConfig:", error);
    }
    let lead;
    let isUpdate = false;
    if (context.conversationId) {
      const existingLead = await storage.getLeadByConversation(context.conversationId, context.businessAccountId);
      if (existingLead) {
        const updatedData = {};
        if (name && name.trim()) updatedData.name = name.trim();
        if (email && email.trim()) updatedData.email = email.trim();
        if (phone && phone.trim()) updatedData.phone = phone.trim();
        if (message) updatedData.message = message;
        if (Object.keys(updatedData).length === 0) {
          lead = existingLead;
          isUpdate = false;
          console.log(`[Lead Skip] No new data to update for lead ${existingLead.id}`);
        } else {
          lead = await storage.updateLead(existingLead.id, context.businessAccountId, updatedData);
          isUpdate = true;
          console.log(`[Lead Update] Updated existing lead ${existingLead.id} for conversation ${context.conversationId} with fields: ${Object.keys(updatedData).join(", ")}`);
        }
      } else {
        const providedPhone = phone ? phone.trim() : null;
        const fieldMap = {
          name: name ? name.trim() : null,
          email: email ? email.trim() : null,
          phone: providedPhone,
          mobile: providedPhone,
          // phone satisfies mobile requirement
          whatsapp: providedPhone
          // phone satisfies whatsapp requirement
        };
        const hasAnyData = name && name.trim() || email && email.trim() || phone && phone.trim();
        if (!hasAnyData) {
          console.log(`[Lead Validation] Cannot create lead - no contact information provided`);
          return {
            success: false,
            error: "No contact information provided",
            message: "To save your information, I need at least your name, email, or phone number. Could you please share that with me?"
          };
        }
        const missingFields = requiredFields.filter((fieldId) => {
          const fieldValue = fieldMap[fieldId];
          return !fieldValue || fieldValue.trim() === "";
        });
        if (missingFields.length > 0) {
          const fieldNames = missingFields.map((f) => {
            if (f === "mobile") return "phone number";
            if (f === "whatsapp") return "WhatsApp number";
            return f;
          });
          console.log(`[Lead Validation] Cannot create lead - missing required fields: ${missingFields.join(", ")}`);
          return {
            success: false,
            error: "Required fields missing",
            message: `To save your information, I still need your ${fieldNames.join(" and ")}. Could you please share that with me?`
          };
        }
        lead = await storage.createLead({
          businessAccountId: context.businessAccountId,
          name: name || null,
          email: email || null,
          phone: phone || null,
          message: message || "Via Chat",
          conversationId: context.conversationId
        });
        console.log(`[Lead Create] Created new lead ${lead.id} for conversation ${context.conversationId} with: ${[name && "name", email && "email", phone && "phone"].filter(Boolean).join(", ")}`);
      }
    } else {
      const hasAnyData = name && name.trim() || email && email.trim() || phone && phone.trim();
      if (!hasAnyData) {
        console.log(`[Lead Validation] Cannot create lead - no contact information provided`);
        return {
          success: false,
          error: "No contact information provided",
          message: "To save your information, I need at least your name, email, or phone number. Could you please share that with me?"
        };
      }
      const providedPhone = phone ? phone.trim() : null;
      const fieldMap = {
        name: name ? name.trim() : null,
        email: email ? email.trim() : null,
        phone: providedPhone,
        mobile: providedPhone,
        // phone satisfies mobile requirement
        whatsapp: providedPhone
        // phone satisfies whatsapp requirement
      };
      const missingFields = requiredFields.filter((fieldId) => {
        const fieldValue = fieldMap[fieldId];
        return !fieldValue || fieldValue.trim() === "";
      });
      if (missingFields.length > 0) {
        const fieldNames = missingFields.map((f) => {
          if (f === "mobile") return "phone number";
          if (f === "whatsapp") return "WhatsApp number";
          return f;
        });
        console.log(`[Lead Validation] Cannot create lead - missing required fields: ${missingFields.join(", ")}`);
        return {
          success: false,
          error: "Required fields missing",
          message: `To save your information, I still need your ${fieldNames.join(" and ")}. Could you please share that with me?`
        };
      }
      lead = await storage.createLead({
        businessAccountId: context.businessAccountId,
        name: name || null,
        email: email || null,
        phone: phone || null,
        message: message || "Via Chat",
        conversationId: null
      });
      console.log(`[Lead Create] Created new lead ${lead.id} without conversation`);
    }
    if (context.conversationId) {
      let newTitle = "Anonymous";
      if (lead.name && lead.name.trim()) {
        newTitle = lead.name.trim();
      } else if (lead.phone && lead.phone.trim()) {
        newTitle = lead.phone.trim();
      } else if (lead.email && lead.email.trim()) {
        newTitle = lead.email.trim();
      }
      try {
        await storage.updateConversationTitle(context.conversationId, context.businessAccountId, newTitle);
        console.log(`[Lead Capture] Updated conversation ${context.conversationId} title to: ${newTitle}`);
      } catch (error) {
        console.error("[Lead Capture] Error updating conversation title:", error);
      }
    }
    return {
      success: true,
      data: { leadId: lead.id, saved: true }
    };
  }
  static async handleListAvailableSlots(params, context) {
    console.log("[Appointments] list_available_slots called with params:", JSON.stringify(params));
    const widgetSettings2 = await storage.getWidgetSettings(context.businessAccountId);
    console.log("[Appointments] Booking enabled:", widgetSettings2?.appointmentBookingEnabled);
    if (widgetSettings2 && widgetSettings2.appointmentBookingEnabled === "false") {
      return {
        success: true,
        data: { slots: {}, total: 0 },
        message: "We are not currently accepting appointments. Please contact us directly for assistance."
      };
    }
    const durationMinutes = params.duration_minutes || 30;
    const nowIST = toZonedTime(/* @__PURE__ */ new Date(), IST_TIMEZONE);
    const today = startOfDay(nowIST);
    const startDate = params.start_date ? startOfDay(toZonedTime(parseISO(params.start_date), IST_TIMEZONE)) : today;
    const endDate = params.end_date ? endOfDay(toZonedTime(parseISO(params.end_date), IST_TIMEZONE)) : endOfDay(addDays(startDate, 6));
    console.log("[Appointments] Date range:", {
      startDate: format(startDate, "yyyy-MM-dd"),
      endDate: format(endDate, "yyyy-MM-dd")
    });
    const [scheduleTemplates2, overrides, existingAppointments] = await Promise.all([
      storage.getScheduleTemplates(context.businessAccountId),
      storage.getSlotOverridesForRange(context.businessAccountId, startDate, endDate),
      storage.getAppointmentsForRange(context.businessAccountId, startDate, endDate)
    ]);
    console.log("[Appointments] Found:", {
      scheduleTemplates: scheduleTemplates2.length,
      overrides: overrides.length,
      appointments: existingAppointments.length
    });
    if (scheduleTemplates2.length > 0) {
      console.log("[Appointments] Schedule templates:", scheduleTemplates2.map((t) => ({
        day: t.dayOfWeek,
        time: `${t.startTime}-${t.endTime}`,
        duration: t.slotDurationMinutes,
        active: t.isActive
      })));
    }
    if (scheduleTemplates2.length === 0 && overrides.length === 0) {
      return {
        success: true,
        data: { slots: {}, total: 0 },
        message: "No availability schedule has been configured yet. Please contact us directly to schedule an appointment."
      };
    }
    const templatesByDay = /* @__PURE__ */ new Map();
    let activeCount = 0;
    scheduleTemplates2.forEach((template) => {
      const day = parseInt(template.dayOfWeek.toString());
      if (!templatesByDay.has(day)) {
        templatesByDay.set(day, []);
      }
      if (template.isActive === "true") {
        templatesByDay.get(day).push(template);
        activeCount++;
      }
    });
    console.log("[Appointments] Active templates:", activeCount, "Days with schedules:", Array.from(templatesByDay.keys()));
    const overridesMap = /* @__PURE__ */ new Map();
    overrides.forEach((override) => {
      const key = `${format(new Date(override.slotDate), "yyyy-MM-dd")}_${override.slotTime}`;
      if (!overridesMap.has(key)) {
        overridesMap.set(key, []);
      }
      overridesMap.get(key).push(override);
    });
    const appointmentsMap = /* @__PURE__ */ new Map();
    existingAppointments.forEach((appt) => {
      if (appt.status !== "cancelled") {
        const key = `${format(new Date(appt.appointmentDate), "yyyy-MM-dd")}_${appt.appointmentTime}`;
        if (!appointmentsMap.has(key)) {
          appointmentsMap.set(key, []);
        }
        appointmentsMap.get(key).push(appt);
      }
    });
    const availableSlots = {};
    let currentDate = new Date(startDate);
    let totalSlots = 0;
    while (isBefore(currentDate, endDate) || currentDate.getTime() === endDate.getTime()) {
      const dayOfWeek = currentDate.getDay();
      const dateKey = format(currentDate, "yyyy-MM-dd");
      const daySlots = [];
      const allDayBlocks = overrides.filter(
        (o) => format(new Date(o.slotDate), "yyyy-MM-dd") === dateKey && o.isAllDay === "true" && o.isAvailable === "false"
      );
      if (allDayBlocks.length > 0) {
        currentDate = addDays(currentDate, 1);
        continue;
      }
      const templates = templatesByDay.get(dayOfWeek) || [];
      for (const template of templates) {
        const slotDuration = parseInt(template.slotDurationMinutes.toString());
        const [startHour, startMin] = template.startTime.split(":").map(Number);
        const [endHour, endMin] = template.endTime.split(":").map(Number);
        let slotTime = startHour * 60 + startMin;
        const endTime = endHour * 60 + endMin;
        while (slotTime + slotDuration <= endTime) {
          const hour = Math.floor(slotTime / 60);
          const min = slotTime % 60;
          const timeStr = `${hour.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
          const slotKey = `${dateKey}_${timeStr}`;
          const overridesForSlot = overridesMap.get(slotKey) || [];
          const isBlocked = overridesForSlot.some((o) => o.isAvailable === "false");
          const appointmentsForSlot = appointmentsMap.get(slotKey) || [];
          const isBooked = appointmentsForSlot.length > 0;
          if (!isBlocked && !isBooked && !daySlots.includes(timeStr)) {
            daySlots.push(timeStr);
          }
          slotTime += slotDuration;
        }
      }
      overridesMap.forEach((overrideList, key) => {
        if (key.startsWith(dateKey)) {
          overrideList.forEach((override) => {
            if (override.isAvailable === "true") {
              const slotKey = `${dateKey}_${override.slotTime}`;
              const appointmentsForSlot = appointmentsMap.get(slotKey) || [];
              const isBooked = appointmentsForSlot.length > 0;
              if (!isBooked && !daySlots.includes(override.slotTime)) {
                daySlots.push(override.slotTime);
              }
            }
          });
        }
      });
      if (daySlots.length > 0) {
        daySlots.sort();
        availableSlots[dateKey] = daySlots;
        totalSlots += daySlots.length;
      }
      currentDate = addDays(currentDate, 1);
    }
    const nextAvailableDate = Object.keys(availableSlots).sort()[0];
    return {
      success: true,
      data: {
        slots: availableSlots,
        total: totalSlots,
        next_available_date: nextAvailableDate || null,
        duration_minutes: durationMinutes
      },
      message: totalSlots > 0 ? `Found ${totalSlots} available time slot(s) across ${Object.keys(availableSlots).length} day(s)` : "No available slots found in the requested date range. Please try different dates or contact us directly."
    };
  }
  static async handleBookAppointment(params, context) {
    const widgetSettings2 = await storage.getWidgetSettings(context.businessAccountId);
    if (widgetSettings2 && widgetSettings2.appointmentBookingEnabled === "false") {
      return {
        success: false,
        error: "Appointments are disabled",
        message: "We are not currently accepting appointments. Please contact us directly for assistance."
      };
    }
    const { patient_name, patient_phone, patient_email, appointment_date, appointment_time, duration_minutes, notes } = params;
    const appointmentDateTime = toZonedTime(parseISO(appointment_date), IST_TIMEZONE);
    const nowIST = toZonedTime(/* @__PURE__ */ new Date(), IST_TIMEZONE);
    const todayIST = startOfDay(nowIST);
    if (isBefore(appointmentDateTime, todayIST)) {
      return {
        success: false,
        error: "Cannot book appointments in the past",
        message: "I cannot book appointments for past dates. Please choose a future date."
      };
    }
    const [scheduleTemplates2, overrides, existingAppointments] = await Promise.all([
      storage.getScheduleTemplates(context.businessAccountId),
      storage.getSlotOverridesForRange(context.businessAccountId, appointmentDateTime, appointmentDateTime),
      storage.getAppointmentsForRange(context.businessAccountId, appointmentDateTime, appointmentDateTime)
    ]);
    const slotKey = `${format(appointmentDateTime, "yyyy-MM-dd")}_${appointment_time}`;
    const conflictingAppointments = existingAppointments.filter(
      (appt) => appt.status !== "cancelled" && appt.appointmentTime === appointment_time
    );
    if (conflictingAppointments.length > 0) {
      return {
        success: false,
        error: "Time slot already booked",
        message: "I'm sorry, but this time slot has just been booked. Let me show you other available times."
      };
    }
    const dayOfWeek = appointmentDateTime.getDay();
    const dateKey = format(appointmentDateTime, "yyyy-MM-dd");
    const relevantOverrides = overrides.filter((o) => {
      const overrideDateKey = format(new Date(o.slotDate), "yyyy-MM-dd");
      return overrideDateKey === dateKey && o.slotTime === appointment_time;
    });
    const isBlockedByOverride = relevantOverrides.some((o) => o.isAvailable === "false");
    if (isBlockedByOverride) {
      return {
        success: false,
        error: "Time slot not available",
        message: "I'm sorry, but this time slot is not available. Please choose another time."
      };
    }
    const isAddedByOverride = relevantOverrides.some((o) => o.isAvailable === "true");
    if (!isAddedByOverride) {
      const dayTemplates = scheduleTemplates2.filter(
        (t) => parseInt(t.dayOfWeek.toString()) === dayOfWeek && t.isActive === "true"
      );
      let isWithinSchedule = false;
      for (const template of dayTemplates) {
        const [startHour, startMin] = template.startTime.split(":").map(Number);
        const [endHour, endMin] = template.endTime.split(":").map(Number);
        const [apptHour, apptMin] = appointment_time.split(":").map(Number);
        const startMinutes = startHour * 60 + startMin;
        const endMinutes = endHour * 60 + endMin;
        const apptMinutes = apptHour * 60 + apptMin;
        if (apptMinutes >= startMinutes && apptMinutes < endMinutes) {
          isWithinSchedule = true;
          break;
        }
      }
      if (!isWithinSchedule) {
        return {
          success: false,
          error: "Time slot outside business hours",
          message: "I'm sorry, but this time is outside our regular hours. Please check available slots."
        };
      }
    }
    const lead = await storage.createLead({
      businessAccountId: context.businessAccountId,
      conversationId: context.conversationId || null,
      name: patient_name,
      email: patient_email || null,
      phone: patient_phone,
      message: notes || `Booked appointment for ${format(appointmentDateTime, "MMMM d, yyyy")} at ${appointment_time}`
    });
    const appointment = await storage.createAppointment({
      businessAccountId: context.businessAccountId,
      conversationId: context.conversationId || null,
      leadId: lead.id,
      patientName: patient_name,
      patientPhone: patient_phone,
      patientEmail: patient_email || null,
      appointmentDate: appointmentDateTime,
      appointmentTime: appointment_time,
      durationMinutes: duration_minutes ? duration_minutes.toString() : "30",
      status: "confirmed",
      notes: notes || null,
      cancellationReason: null
    });
    const formattedDate = format(appointmentDateTime, "EEEE, MMMM d, yyyy");
    const [hour, min] = appointment_time.split(":").map(Number);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    const formattedTime = `${displayHour}:${min.toString().padStart(2, "0")} ${ampm}`;
    return {
      success: true,
      data: { appointmentId: appointment.id },
      message: `Perfect! I've booked your appointment for ${formattedDate} at ${formattedTime}. You'll receive a confirmation shortly. See you then, ${patient_name}!`
    };
  }
  static async handleGetJourneyProgress(context) {
    if (!context.conversationId) {
      return {
        success: false,
        error: "No conversation ID provided"
      };
    }
    const { journeyService: journeyService2 } = await Promise.resolve().then(() => (init_journeyService(), journeyService_exports));
    const journeyState = await journeyService2.getJourneyState(context.conversationId);
    if (!journeyState || journeyState.completed) {
      return {
        success: true,
        data: {
          active: false,
          message: "No active journey"
        }
      };
    }
    const journey = await storage.getJourney(journeyState.journeyId, context.businessAccountId);
    const allSteps = await storage.getJourneySteps(journeyState.journeyId);
    const sortedSteps = allSteps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
    const currentStep = sortedSteps[journeyState.currentStepIndex];
    const collectedAnswers = {};
    for (const [stepId, answer] of Array.from(journeyState.responses.entries())) {
      const step = sortedSteps.find((s) => s.id === stepId);
      if (step) {
        collectedAnswers[step.questionText || "Unknown"] = answer;
      }
    }
    const remainingSteps = sortedSteps.slice(journeyState.currentStepIndex);
    const requiredRemaining = remainingSteps.filter((s) => s.isRequired === "true").map((s) => ({
      id: s.id,
      question: s.questionText,
      order: s.stepOrder
    }));
    return {
      success: true,
      data: {
        active: true,
        journeyName: journey?.name || "Unknown Journey",
        currentStep: currentStep ? {
          id: currentStep.id,
          question: currentStep.questionText,
          required: currentStep.isRequired === "true"
        } : null,
        collectedAnswers,
        requiredStepsRemaining: requiredRemaining,
        totalSteps: sortedSteps.length,
        completedSteps: journeyState.currentStepIndex,
        progress: `${journeyState.currentStepIndex}/${sortedSteps.length}`
      }
    };
  }
  static async handleRecordJourneyAnswer(params, context) {
    let { step_id, answer } = params;
    if (!context.conversationId) {
      return {
        success: false,
        error: "No conversation ID provided"
      };
    }
    if (!answer) {
      return {
        success: false,
        error: "Missing required parameter: answer"
      };
    }
    const { journeyService: journeyService2 } = await Promise.resolve().then(() => (init_journeyService(), journeyService_exports));
    const { db: db2 } = await Promise.resolve().then(() => (init_db(), db_exports));
    const { journeyResponses: journeyResponses3 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
    const journeyState = await journeyService2.getJourneyState(context.conversationId);
    if (!journeyState || journeyState.completed) {
      return {
        success: false,
        error: "No active journey to record answer for"
      };
    }
    const allSteps = await storage.getJourneySteps(journeyState.journeyId);
    const sortedSteps = allSteps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
    const currentStep = sortedSteps[journeyState.currentStepIndex];
    if (!currentStep) {
      return {
        success: false,
        error: "No current step found"
      };
    }
    const isValidStepId = allSteps.some((s) => s.id === step_id);
    const isCurrentStep = step_id === currentStep.id;
    if (!step_id || !isValidStepId || !isCurrentStep) {
      console.warn(`[Journey] Invalid or mismatched step_id "${step_id}" provided - overriding with current step: ${currentStep.id}`);
      step_id = currentStep.id;
    }
    console.log(`[Journey] Recording answer for step: ${step_id} (${currentStep.questionText})`);
    journeyState.responses.set(step_id, answer);
    try {
      await db2.insert(journeyResponses3).values({
        sessionId: journeyState.sessionId,
        journeyId: journeyState.journeyId,
        conversationId: context.conversationId,
        stepId: step_id,
        response: answer
      });
    } catch (error) {
      if (!error.message?.includes("duplicate")) {
        throw error;
      }
    }
    return {
      success: true,
      message: `Recorded answer: "${answer}"`
    };
  }
  static async handleSkipJourneyStep(params, context) {
    let { step_id, reason } = params;
    if (!context.conversationId) {
      return {
        success: false,
        error: "No conversation ID provided"
      };
    }
    if (!reason) {
      return {
        success: false,
        error: "Missing required parameter: reason"
      };
    }
    const { journeyService: journeyService2 } = await Promise.resolve().then(() => (init_journeyService(), journeyService_exports));
    const journeyState = await journeyService2.getJourneyState(context.conversationId);
    if (!journeyState || journeyState.completed) {
      return {
        success: false,
        error: "No active journey"
      };
    }
    const allSteps = await storage.getJourneySteps(journeyState.journeyId);
    const sortedSteps = allSteps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
    const currentStep = sortedSteps[journeyState.currentStepIndex];
    if (!currentStep) {
      return {
        success: false,
        error: "No current step found"
      };
    }
    const isValidStepId = allSteps.some((s) => s.id === step_id);
    const isCurrentStep = step_id === currentStep.id;
    if (!step_id || !isValidStepId || !isCurrentStep) {
      console.warn(`[Journey] Invalid or mismatched step_id "${step_id}" provided - overriding with current step: ${currentStep.id}`);
      step_id = currentStep.id;
    }
    console.log(`[Journey] Skipping step: ${step_id} (${currentStep.questionText}) - Reason: ${reason}`);
    journeyState.responses.set(step_id, `[SKIPPED: ${reason}]`);
    return {
      success: true,
      message: `Skipped step: ${reason}`
    };
  }
  static async handleCompleteJourney(params, context) {
    const { summary } = params;
    if (!context.conversationId) {
      return {
        success: false,
        error: "No conversation ID provided"
      };
    }
    const { journeyService: journeyService2 } = await Promise.resolve().then(() => (init_journeyService(), journeyService_exports));
    const journeyState = await journeyService2.getJourneyState(context.conversationId);
    if (!journeyState || journeyState.completed) {
      return {
        success: false,
        error: "No active journey to complete"
      };
    }
    const allSteps = await storage.getJourneySteps(journeyState.journeyId);
    const requiredSteps = allSteps.filter((s) => s.isRequired === "true");
    const missingRequired = requiredSteps.filter((s) => !journeyState.responses.has(s.id));
    if (missingRequired.length > 0) {
      const missingQuestions = missingRequired.map((s) => s.questionText).join(", ");
      return {
        success: false,
        error: `Cannot complete journey: Missing required fields: ${missingQuestions}`
      };
    }
    await journeyService2.completeJourney(context.conversationId);
    console.log(`[Journey] Completed: ${summary}`);
    return {
      success: true,
      message: `Journey completed successfully! ${summary}`
    };
  }
  static async handleRecordCurrentJourneyAnswer(params, context) {
    const { answer } = params;
    if (!context.conversationId) {
      return {
        success: false,
        error: "No conversation ID provided"
      };
    }
    if (!answer) {
      return {
        success: false,
        error: "Missing required parameter: answer"
      };
    }
    const { journeyService: journeyService2 } = await Promise.resolve().then(() => (init_journeyService(), journeyService_exports));
    const { db: db2 } = await Promise.resolve().then(() => (init_db(), db_exports));
    const { journeyResponses: journeyResponses3 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
    const journeyState = await journeyService2.getJourneyState(context.conversationId);
    if (!journeyState || journeyState.completed) {
      return {
        success: false,
        error: "No active journey to record answer for"
      };
    }
    const allSteps = await storage.getJourneySteps(journeyState.journeyId);
    const sortedSteps = allSteps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
    const currentStep = sortedSteps[journeyState.currentStepIndex];
    if (!currentStep) {
      return {
        success: false,
        error: "No current step found"
      };
    }
    const step_id = currentStep.id;
    console.log(`[Journey] Recording answer for current step: ${step_id} (${currentStep.questionText})`);
    journeyState.responses.set(step_id, answer);
    try {
      await db2.insert(journeyResponses3).values({
        sessionId: journeyState.sessionId,
        journeyId: journeyState.journeyId,
        conversationId: context.conversationId,
        stepId: step_id,
        response: answer
      });
    } catch (error) {
      if (!error.message?.includes("duplicate")) {
        throw error;
      }
    }
    return {
      success: true,
      message: `Recorded answer: "${answer}"`
    };
  }
  static async handleSkipCurrentJourneyStep(params, context) {
    const { reason } = params;
    if (!context.conversationId) {
      return {
        success: false,
        error: "No conversation ID provided"
      };
    }
    if (!reason) {
      return {
        success: false,
        error: "Missing required parameter: reason"
      };
    }
    const { journeyService: journeyService2 } = await Promise.resolve().then(() => (init_journeyService(), journeyService_exports));
    const journeyState = await journeyService2.getJourneyState(context.conversationId);
    if (!journeyState || journeyState.completed) {
      return {
        success: false,
        error: "No active journey"
      };
    }
    const allSteps = await storage.getJourneySteps(journeyState.journeyId);
    const sortedSteps = allSteps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
    const currentStep = sortedSteps[journeyState.currentStepIndex];
    if (!currentStep) {
      return {
        success: false,
        error: "No current step found"
      };
    }
    const step_id = currentStep.id;
    console.log(`[Journey] Skipping current step: ${step_id} (${currentStep.questionText}) - Reason: ${reason}`);
    journeyState.responses.set(step_id, `[SKIPPED: ${reason}]`);
    return {
      success: true,
      message: `Skipped step: ${reason}`
    };
  }
};

// server/conversationMemory.ts
var ConversationMemoryService = class {
  conversations = /* @__PURE__ */ new Map();
  RETENTION_MINUTES = 15;
  storeMessage(userId, role, content) {
    const conversation = this.conversations.get(userId) || {
      messages: [],
      lastActivity: /* @__PURE__ */ new Date()
    };
    conversation.messages.push({
      role,
      content,
      timestamp: /* @__PURE__ */ new Date()
    });
    conversation.lastActivity = /* @__PURE__ */ new Date();
    this.conversations.set(userId, conversation);
    this.cleanupOldMessages(userId);
  }
  getConversationHistory(userId) {
    this.cleanupExpiredConversations();
    const conversation = this.conversations.get(userId);
    if (!conversation) {
      return [];
    }
    return conversation.messages.map((msg) => ({
      role: msg.role,
      content: msg.content
    }));
  }
  clearConversation(userId) {
    this.conversations.delete(userId);
  }
  cleanupOldMessages(userId) {
    const conversation = this.conversations.get(userId);
    if (!conversation) return;
    const cutoffTime = /* @__PURE__ */ new Date();
    cutoffTime.setMinutes(cutoffTime.getMinutes() - this.RETENTION_MINUTES);
    conversation.messages = conversation.messages.filter(
      (msg) => msg.timestamp > cutoffTime
    );
    if (conversation.messages.length === 0) {
      this.conversations.delete(userId);
    }
  }
  cleanupExpiredConversations() {
    const cutoffTime = /* @__PURE__ */ new Date();
    cutoffTime.setMinutes(cutoffTime.getMinutes() - this.RETENTION_MINUTES);
    Array.from(this.conversations.entries()).forEach(([userId, conversation]) => {
      if (conversation.lastActivity < cutoffTime) {
        this.conversations.delete(userId);
      }
    });
  }
};
var conversationMemory = new ConversationMemoryService();

// server/chatService.ts
init_storage();
init_businessContextCache();

// server/services/autoEscalationService.ts
init_storage();
import OpenAI3 from "openai";

// server/services/ticketIntelligenceService.ts
init_storage();
import OpenAI2 from "openai";
var TicketIntelligenceService = class {
  async getOpenAIClient(businessAccountId) {
    const businessAccount = await storage.getBusinessAccount(businessAccountId);
    const apiKey = businessAccount?.openaiApiKey || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OpenAI API key not configured for this business account");
    }
    return new OpenAI2({ apiKey });
  }
  async analyzeTicket(businessAccountId, ticketId, subject, description, customerEmail, conversationHistory) {
    const openai = await this.getOpenAIClient(businessAccountId);
    let conversationContext = "";
    if (conversationHistory && conversationHistory.length > 0) {
      conversationContext = "\n\nConversation History:\n" + conversationHistory.map(
        (msg) => `[${msg.timestamp.toISOString()}] ${msg.role.toUpperCase()}: ${msg.content}`
      ).join("\n");
    }
    const analysisPrompt = `You are an expert customer support analyst. Analyze the following support ticket and provide detailed insights.

Ticket Information:
Subject: ${subject}
Description: ${description}
Customer Email: ${customerEmail}${conversationContext}

Please analyze this ticket and provide the following information in JSON format:

1. priority: Classify as "low", "medium", "high", or "urgent"
   - urgent: Customer is angry, threatening to leave, or has a critical issue blocking their business
   - high: Important issue affecting customer's work but has workarounds
   - medium: Non-critical issue or general inquiry
   - low: Nice-to-have requests or low-impact issues

2. category: Classify as "technical", "billing", "feature_request", "general", "bug_report", "account", or "product_inquiry"

3. sentimentScore: Rate from -1 (very negative) to 1 (very positive)

4. emotionalState: Classify as "happy", "neutral", "frustrated", or "angry"

5. churnRisk: Assess as "low", "medium", or "high" based on:
   - Keywords like "cancel", "refund", "disappointed", "frustrated"
   - Repeated issues or escalations
   - Negative sentiment
   - Threats to leave

6. summary: Brief 1-2 sentence summary of the issue

7. suggestedActions: Array of 2-4 specific action items for the support team

8. requiresImmediate: Boolean - true if needs immediate attention (angry customer, security issue, critical bug)

9. keyIssues: Array of 2-4 core problems identified in the ticket

Respond with ONLY valid JSON matching this exact structure:
{
  "priority": "low|medium|high|urgent",
  "category": "technical|billing|feature_request|general|bug_report|account|product_inquiry",
  "sentimentScore": -1 to 1,
  "emotionalState": "happy|neutral|frustrated|angry",
  "churnRisk": "low|medium|high",
  "summary": "string",
  "suggestedActions": ["action1", "action2", ...],
  "requiresImmediate": boolean,
  "keyIssues": ["issue1", "issue2", ...]
}`;
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a customer support analyst. Always respond with valid JSON only, no markdown formatting."
          },
          {
            role: "user",
            content: analysisPrompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1e3
      });
      const responseText = completion.choices[0].message.content?.trim() || "{}";
      let jsonText = responseText;
      if (jsonText.startsWith("```json")) {
        jsonText = jsonText.replace(/```json\n?/, "").replace(/\n?```$/, "");
      } else if (jsonText.startsWith("```")) {
        jsonText = jsonText.replace(/```\n?/, "").replace(/\n?```$/, "");
      }
      const analysis = JSON.parse(jsonText);
      await storage.updateTicketAIAnalysis(
        ticketId,
        JSON.stringify(analysis),
        analysis.priority,
        analysis.category,
        analysis.sentimentScore,
        analysis.emotionalState,
        analysis.churnRisk
      );
      return analysis;
    } catch (error) {
      console.error("Ticket analysis error:", error);
      const fallbackAnalysis = {
        priority: "medium",
        category: "general",
        sentimentScore: 0,
        emotionalState: "neutral",
        churnRisk: "low",
        summary: "Unable to analyze ticket automatically. Manual review required.",
        suggestedActions: ["Review ticket manually", "Contact customer within 24 hours"],
        requiresImmediate: false,
        keyIssues: ["Analysis failed - manual review needed"]
      };
      await storage.updateTicketAIAnalysis(
        ticketId,
        JSON.stringify(fallbackAnalysis),
        fallbackAnalysis.priority,
        fallbackAnalysis.category,
        fallbackAnalysis.sentimentScore,
        fallbackAnalysis.emotionalState,
        fallbackAnalysis.churnRisk
      );
      return fallbackAnalysis;
    }
  }
  async attemptAutoResolution(businessAccountId, ticketId, subject, description, customerContext) {
    const openai = await this.getOpenAIClient(businessAccountId);
    const [products3, faqs3, businessAccount] = await Promise.all([
      storage.getAllProducts(businessAccountId),
      storage.getAllFaqs(businessAccountId),
      storage.getBusinessAccount(businessAccountId)
    ]);
    const contextInfo = {
      business: {
        name: businessAccount?.name || "Our Business",
        description: businessAccount?.description || "",
        products: products3.slice(0, 10).map((p) => ({ name: p.name, description: p.description })),
        faqs: faqs3.slice(0, 15).map((f) => ({ question: f.question, answer: f.answer }))
      },
      customer: customerContext || {}
    };
    const resolutionPrompt = `You are an AI customer support agent attempting to resolve a support ticket automatically.

Ticket Information:
Subject: ${subject}
Description: ${description}

Business Context:
${JSON.stringify(contextInfo, null, 2)}

Your task is to determine if this ticket can be resolved automatically and propose a solution.

Consider the following:
1. Can this be answered using the FAQ knowledge base?
2. Is this a simple how-to question?
3. Is this a product inquiry that can be answered with product information?
4. Or does this require human intervention (account changes, billing issues, complex technical problems)?

Respond with ONLY valid JSON matching this structure:
{
  "canResolve": boolean,
  "confidence": 0.0 to 1.0,
  "proposedSolution": "detailed solution text that will be sent to the customer",
  "reasoning": "internal explanation of why this can/cannot be auto-resolved",
  "requiresHumanReview": boolean,
  "additionalQuestionsNeeded": ["question1 if more info needed", ...]
}

Guidelines for proposedSolution:
- Be friendly, helpful, and professional
- Include specific steps if it's a how-to question
- Reference relevant products or FAQs when applicable
- If you need more information, ask clear questions
- Set canResolve=false if the issue requires account access, billing changes, or is too complex`;
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a helpful AI customer support agent. Always respond with valid JSON only."
          },
          {
            role: "user",
            content: resolutionPrompt
          }
        ],
        temperature: 0.5,
        max_tokens: 1500
      });
      const responseText = completion.choices[0].message.content?.trim() || "{}";
      let jsonText = responseText;
      if (jsonText.startsWith("```json")) {
        jsonText = jsonText.replace(/```json\n?/, "").replace(/\n?```$/, "");
      } else if (jsonText.startsWith("```")) {
        jsonText = jsonText.replace(/```\n?/, "").replace(/\n?```$/, "");
      }
      const resolution = JSON.parse(jsonText);
      return resolution;
    } catch (error) {
      console.error("Auto-resolution attempt error:", error);
      return {
        canResolve: false,
        confidence: 0,
        proposedSolution: "",
        reasoning: "Auto-resolution failed - requires human agent",
        requiresHumanReview: true,
        additionalQuestionsNeeded: []
      };
    }
  }
  async generateAIDraftResponse(businessAccountId, ticketId, ticketSubject, ticketDescription, conversationHistory) {
    const openai = await this.getOpenAIClient(businessAccountId);
    const ticket = await storage.getSupportTicket(ticketId, businessAccountId);
    const analysis = ticket?.aiAnalysis ? JSON.parse(ticket.aiAnalysis) : null;
    const [products3, faqs3, businessAccount] = await Promise.all([
      storage.getAllProducts(businessAccountId),
      storage.getAllFaqs(businessAccountId),
      storage.getBusinessAccount(businessAccountId)
    ]);
    const conversationContext = conversationHistory.map(
      (msg) => `${msg.role.toUpperCase()}: ${msg.content}`
    ).join("\n\n");
    const draftPrompt = `You are drafting a response for a customer support agent to review and send.

Ticket Subject: ${ticketSubject}
Original Issue: ${ticketDescription}

Conversation So Far:
${conversationContext}

Business Context:
- Business: ${businessAccount?.name || "Our Business"}
- Description: ${businessAccount?.description || ""}
${analysis ? `
Ticket Analysis:
- Priority: ${analysis.priority}
- Category: ${analysis.category}
- Emotional State: ${analysis.emotionalState}
- Key Issues: ${analysis.keyIssues.join(", ")}` : ""}

Available Products: ${products3.slice(0, 5).map((p) => p.name).join(", ")}
FAQ Topics Available: ${faqs3.slice(0, 8).map((f) => f.question).join(", ")}

Draft a professional, empathetic response that:
1. Acknowledges the customer's issue
2. Provides a helpful solution or next steps
3. Matches the tone to the customer's emotional state (be more empathetic if they're frustrated/angry)
4. Is concise but thorough
5. Includes specific action items or timeline if applicable
6. Ends with an offer for further assistance

Write ONLY the draft response text (no JSON, no labels):`;
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a professional customer support agent. Write clear, empathetic responses that solve customer problems."
          },
          {
            role: "user",
            content: draftPrompt
          }
        ],
        temperature: 0.7,
        max_tokens: 800
      });
      return completion.choices[0].message.content?.trim() || "Unable to generate draft response. Please compose manually.";
    } catch (error) {
      console.error("Draft response generation error:", error);
      return "AI draft generation failed. Please compose your response manually.";
    }
  }
  async detectChurnRiskFromConversation(businessAccountId, conversationId, customerEmail) {
    const openai = await this.getOpenAIClient(businessAccountId);
    const messages2 = await storage.getMessagesByConversation(conversationId, businessAccountId);
    const conversationText = messages2.map(
      (msg) => `${msg.role === "user" ? "CUSTOMER" : "AI"}: ${msg.content}`
    ).join("\n");
    const churnPrompt = `Analyze this customer conversation for churn risk (likelihood they will cancel/leave).

Conversation:
${conversationText}

Look for indicators like:
- Cancellation intent ("cancel", "refund", "disappointed")
- Repeated frustration or unresolved issues
- Comparison to competitors
- Time/money complaints
- Negative sentiment patterns
- Threats to leave
- Requests for manager/escalation

Respond with ONLY valid JSON:
{
  "risk": "low|medium|high",
  "confidence": 0.0 to 1.0,
  "indicators": ["specific phrases or patterns found"],
  "recommendedActions": ["specific retention actions to take"]
}`;
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a customer retention analyst. Respond with valid JSON only."
          },
          {
            role: "user",
            content: churnPrompt
          }
        ],
        temperature: 0.3,
        max_tokens: 600
      });
      const responseText = completion.choices[0].message.content?.trim() || "{}";
      let jsonText = responseText.replace(/```json\n?/, "").replace(/```\n?/, "").replace(/\n?```$/, "");
      return JSON.parse(jsonText);
    } catch (error) {
      console.error("Churn detection error:", error);
      return {
        risk: "low",
        confidence: 0,
        indicators: [],
        recommendedActions: ["Review conversation manually for retention opportunities"]
      };
    }
  }
  async suggestFAQFromTickets(businessAccountId, ticketIds) {
    const openai = await this.getOpenAIClient(businessAccountId);
    const ticketsData = await Promise.all(
      ticketIds.map((id) => storage.getSupportTicket(id, businessAccountId))
    );
    const tickets = ticketsData.filter((t) => t !== void 0);
    if (tickets.length === 0) {
      return [];
    }
    const ticketSummaries = tickets.map((t) => ({
      subject: t.subject,
      category: t.category,
      resolution: t.autoResolutionSummary || "Human resolved"
    }));
    const faqPrompt = `Analyze these resolved support tickets and suggest new FAQ entries that could prevent similar tickets.

Resolved Tickets:
${JSON.stringify(ticketSummaries, null, 2)}

Identify common patterns and suggest 2-4 FAQ entries that would help customers find answers without creating tickets.

Respond with ONLY valid JSON array:
[
  {
    "question": "clear, customer-facing question",
    "answer": "helpful, detailed answer",
    "reasoning": "why this FAQ would be valuable",
    "frequency": number of similar tickets (estimate)
  }
]`;
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a knowledge base curator. Respond with valid JSON only."
          },
          {
            role: "user",
            content: faqPrompt
          }
        ],
        temperature: 0.6,
        max_tokens: 1200
      });
      const responseText = completion.choices[0].message.content?.trim() || "[]";
      let jsonText = responseText.replace(/```json\n?/, "").replace(/```\n?/, "").replace(/\n?```$/, "");
      return JSON.parse(jsonText);
    } catch (error) {
      console.error("FAQ suggestion error:", error);
      return [];
    }
  }
};
var ticketIntelligenceService = new TicketIntelligenceService();

// server/services/autoEscalationService.ts
var AutoEscalationService = class {
  async getOpenAIClient(businessAccountId) {
    const businessAccount = await storage.getBusinessAccount(businessAccountId);
    const apiKey = businessAccount?.openaiApiKey || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OpenAI API key not configured for this business account");
    }
    return new OpenAI3({ apiKey });
  }
  /**
   * Analyzes a conversation to determine if it should be escalated to a support ticket
   * This runs automatically after AI responses
   */
  async analyzeForEscalation(businessAccountId, conversationId, customerMessage, aiResponse, conversationHistory) {
    const openai = await this.getOpenAIClient(businessAccountId);
    const conversationContext = conversationHistory.slice(-6).map(
      (msg) => `${msg.role === "user" ? "CUSTOMER" : "AI"}: ${msg.content}`
    ).join("\n");
    const analysisPrompt = `You are an AI support escalation analyzer. Determine if this conversation needs to be escalated to a human support agent.

Recent Conversation:
${conversationContext}

Latest Exchange:
CUSTOMER: ${customerMessage}
AI: ${aiResponse}

ESCALATION TRIGGERS (auto-escalate if ANY detected):
1. **Frustrated/Angry Customer**: Language like "this is ridiculous", "terrible", "useless", "waste of time"
2. **Repeated Questions**: Customer asks same question 2+ times because AI didn't fully resolve it
3. **Complex Issue**: Requires account access, billing changes, refunds, cancellations, technical troubleshooting
4. **AI Confusion**: AI gave vague, uncertain, or "I don't know" type response
5. **Explicit Human Request**: "I want to speak to someone", "talk to a human", "this isn't helping"
6. **Churn Risk**: Words like "cancel", "refund", "disappointed", "switch to competitor"
7. **Urgent Problem**: "not working", "broken", "emergency", "asap", "immediately"

DO NOT ESCALATE for:
- Simple product questions successfully answered
- General browsing/exploring
- Small talk or greetings
- Successfully completed bookings/lead captures
- Questions fully answered by AI

Respond with ONLY valid JSON:
{
  "shouldEscalate": boolean,
  "confidence": 0.0 to 1.0,
  "reason": "brief explanation why escalate or not",
  "priority": "low|medium|high|urgent",
  "sentiment": -1 to 1 (negative to positive),
  "emotionalState": "happy|neutral|frustrated|angry",
  "churnRisk": "low|medium|high"
}`;
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an AI escalation analyzer. Respond with valid JSON only."
          },
          {
            role: "user",
            content: analysisPrompt
          }
        ],
        temperature: 0.3,
        max_tokens: 400
      });
      const responseText = completion.choices[0].message.content?.trim() || "{}";
      let jsonText = responseText;
      if (jsonText.startsWith("```json")) {
        jsonText = jsonText.replace(/```json\n?/, "").replace(/\n?```$/, "");
      } else if (jsonText.startsWith("```")) {
        jsonText = jsonText.replace(/```\n?/, "").replace(/\n?```$/, "");
      }
      const analysis = JSON.parse(jsonText);
      console.log("[AutoEscalation] Analysis:", {
        shouldEscalate: analysis.shouldEscalate,
        confidence: analysis.confidence,
        reason: analysis.reason
      });
      return analysis;
    } catch (error) {
      console.error("[AutoEscalation] Analysis error:", error);
      return {
        shouldEscalate: false,
        confidence: 0,
        reason: "Analysis failed - no escalation",
        priority: "medium",
        sentiment: 0,
        emotionalState: "neutral",
        churnRisk: "low"
      };
    }
  }
  /**
   * Automatically creates a support ticket and attempts AI auto-resolution
   * Returns the ticket ID if created, null otherwise
   */
  async autoEscalateToTicket(businessAccountId, conversationId, escalationAnalysis) {
    try {
      const conversation = await storage.getConversation(conversationId, businessAccountId);
      const messages2 = await storage.getMessagesByConversation(conversationId, businessAccountId);
      if (!conversation || messages2.length === 0) {
        console.error("[AutoEscalation] No conversation found");
        return null;
      }
      const allLeads = await storage.getAllLeads(businessAccountId);
      const lead = allLeads.find((l) => l.conversationId === conversationId) || null;
      const customerName = lead?.name || conversation.title || "Unknown Customer";
      const customerEmail = lead?.email || null;
      const customerPhone = lead?.phone || null;
      const firstUserMessage = messages2.find((m) => m.role === "user");
      const lastUserMessage = messages2.filter((m) => m.role === "user").slice(-1)[0];
      const subject = firstUserMessage?.content.substring(0, 100) || "Customer Support Request";
      const description = lastUserMessage?.content || "Customer needs assistance";
      const ticket = await storage.createSupportTicket({
        businessAccountId,
        conversationId,
        customerName,
        customerEmail,
        customerPhone,
        subject,
        description,
        status: "open",
        priority: escalationAnalysis.priority,
        category: "general",
        // Will be updated by AI analysis
        aiPriority: escalationAnalysis.priority,
        sentimentScore: escalationAnalysis.sentiment.toString(),
        emotionalState: escalationAnalysis.emotionalState,
        churnRisk: escalationAnalysis.churnRisk,
        autoResolved: "false"
      });
      console.log("[AutoEscalation] Created ticket:", ticket.ticketNumber, "for conversation:", conversationId);
      await ticketIntelligenceService.analyzeTicket(
        businessAccountId,
        ticket.id,
        subject,
        description,
        customerEmail || "Unknown",
        messages2.map((m) => ({
          role: m.role === "user" ? "customer" : "agent",
          content: m.content,
          timestamp: m.createdAt
        }))
      );
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      const autoResolutionEnabled = businessAccount?.autoResolutionEnabled !== "false";
      const confidenceThreshold = Number(businessAccount?.autoResolutionConfidence || 75) / 100;
      const humanOnlyCategories = (businessAccount?.humanOnlyCategories || "").split(",").map((c) => c.trim().toLowerCase()).filter(Boolean);
      const autoResolveAttempt = await ticketIntelligenceService.attemptAutoResolution(
        businessAccountId,
        ticket.id,
        subject,
        description,
        {
          previousTickets: 0,
          accountAge: "new",
          productsPurchased: []
        }
      );
      const ticketCategory = autoResolveAttempt.category?.toLowerCase() || "general";
      const requiresHuman = humanOnlyCategories.includes(ticketCategory);
      if (autoResolutionEnabled && !requiresHuman && autoResolveAttempt.canResolve && autoResolveAttempt.confidence >= confidenceThreshold) {
        console.log("[AutoEscalation] Auto-resolving ticket with confidence:", autoResolveAttempt.confidence);
        await storage.createTicketMessage({
          ticketId: ticket.id,
          senderName: "AI Assistant",
          senderType: "agent",
          message: autoResolveAttempt.proposedSolution
        });
        await storage.resolveTicket(ticket.id, businessAccountId, true, autoResolveAttempt.proposedSolution);
        await this.sendResolutionToChat(conversationId, businessAccountId, autoResolveAttempt.proposedSolution);
        console.log(`[AutoEscalation] \u2713 Ticket ${ticket.id} auto-resolved and sent to chat (confidence: ${autoResolveAttempt.confidence}, threshold: ${confidenceThreshold})`);
        return ticket.id;
      } else {
        const reason = !autoResolutionEnabled ? "auto-resolution disabled" : requiresHuman ? `category '${ticketCategory}' requires human` : `low confidence (${autoResolveAttempt.confidence.toFixed(2)} < ${confidenceThreshold})`;
        console.log(`[AutoEscalation] Ticket created but needs human review. Reason: ${reason}`);
        await storage.updateSupportTicket(ticket.id, businessAccountId, {
          aiDraftedResponse: autoResolveAttempt.proposedSolution
        });
        return ticket.id;
      }
    } catch (error) {
      console.error("[AutoEscalation] Error creating/resolving ticket:", error);
      return null;
    }
  }
  /**
   * Get the auto-resolved response for a ticket to send back to customer
   */
  async getAutoResolvedResponse(ticketId, businessAccountId) {
    try {
      const messages2 = await storage.getTicketMessages(ticketId, businessAccountId);
      const aiMessage = messages2.find((m) => m.senderType === "agent" && m.senderName === "AI Assistant");
      return aiMessage?.message || null;
    } catch (error) {
      console.error("[AutoEscalation] Error getting auto-resolved response:", error);
      return null;
    }
  }
  /**
   * Send the AI resolution back to the chat conversation
   * This makes the auto-resolution seamless - customer just sees Chroney respond
   */
  async sendResolutionToChat(conversationId, businessAccountId, resolutionMessage) {
    try {
      await storage.createMessage({
        conversationId,
        businessAccountId,
        role: "assistant",
        content: resolutionMessage,
        timestamp: /* @__PURE__ */ new Date()
      });
      console.log("[AutoEscalation] AI resolution sent to chat conversation");
    } catch (error) {
      console.error("[AutoEscalation] Error sending resolution to chat:", error);
    }
  }
};
var autoEscalationService = new AutoEscalationService();

// server/services/feedbackMonitoringService.ts
init_storage();
init_aiLearningService();
var FeedbackMonitoringService = class {
  /**
   * Analyze customer message after AI auto-resolution to detect satisfaction
   * Returns true if customer is satisfied, false if dissatisfied, null if neutral
   */
  analyzeFeedback(message) {
    const lowerMessage = message.toLowerCase().trim();
    const positivePatterns = [
      /thank/i,
      /thanks/i,
      /great/i,
      /perfect/i,
      /helpful/i,
      /appreciate/i,
      /awesome/i,
      /excellent/i,
      /good/i,
      /solved/i,
      /fixed/i,
      /works/i,
      /^ok$/i,
      /^okay$/i,
      /got it/i,
      /understood/i
    ];
    const negativePatterns = [
      /doesn't work/i,
      /not working/i,
      /didn't help/i,
      /still (have|got|experiencing)/i,
      /that's wrong/i,
      /incorrect/i,
      /doesn't make sense/i,
      /confused/i,
      /speak to (a )?human/i,
      /talk to (a )?person/i,
      /representative/i,
      /supervisor/i,
      /manager/i,
      /not satisfied/i,
      /unhappy/i,
      /frustrated/i,
      /angry/i,
      /terrible/i,
      /awful/i,
      /useless/i
    ];
    for (const pattern of positivePatterns) {
      if (pattern.test(lowerMessage)) {
        return { isSatisfied: true, reason: "Positive feedback detected" };
      }
    }
    for (const pattern of negativePatterns) {
      if (pattern.test(lowerMessage)) {
        return { isSatisfied: false, reason: "Negative feedback or escalation request detected" };
      }
    }
    if (lowerMessage.includes("?") || lowerMessage.split(" ").length > 5) {
      return { isSatisfied: null, reason: "Follow-up question or neutral message" };
    }
    return { isSatisfied: null, reason: "Unclear feedback" };
  }
  /**
   * Monitor post-resolution feedback from customer
   * Called when customer sends a message after AI auto-resolved their ticket
   */
  async monitorPostResolutionFeedback(businessAccountId, conversationId, customerMessage) {
    try {
      const allTickets = await storage.getAllSupportTickets(businessAccountId);
      const recentlyResolvedTicket = allTickets.find(
        (t) => t.conversationId === conversationId && t.autoResolved === "true" && t.status === "resolved" && // Only check tickets resolved in last 24 hours
        t.resolvedAt && new Date(t.resolvedAt).getTime() > Date.now() - 24 * 60 * 60 * 1e3
      );
      if (!recentlyResolvedTicket) {
        return;
      }
      const feedback = this.analyzeFeedback(customerMessage);
      console.log(`[FeedbackMonitor] Post-resolution feedback for ticket ${recentlyResolvedTicket.id}:`, feedback);
      await storage.updateSupportTicket(
        recentlyResolvedTicket.id,
        businessAccountId,
        { customerFeedback: feedback.isSatisfied === null ? "neutral" : feedback.isSatisfied ? "positive" : "negative" }
      );
      if (feedback.isSatisfied === false) {
        console.log(`[FeedbackMonitor] Negative feedback detected - reopening ticket and escalating to human`);
        await storage.reopenTicket(recentlyResolvedTicket.id, businessAccountId);
        await storage.updateSupportTicket(
          recentlyResolvedTicket.id,
          businessAccountId,
          {
            priority: "high",
            autoResolved: "false",
            // Mark as NOT auto-resolved since it failed
            description: `${recentlyResolvedTicket.description}

[Escalation] Customer dissatisfied with AI resolution: "${feedback.reason}". Original message: "${customerMessage}"`
          }
        );
        await storage.createTicketMessage({
          ticketId: recentlyResolvedTicket.id,
          senderName: "System",
          senderType: "agent",
          message: `\u26A0\uFE0F AI auto-resolution failed. Customer expressed dissatisfaction: "${customerMessage}". Ticket reopened and escalated to human agent.`,
          messageType: "text",
          isInternal: "true",
          aiDrafted: "false"
        });
      } else if (feedback.isSatisfied === true) {
        console.log(`[FeedbackMonitor] \u2713 Positive feedback - AI resolution successful`);
        await storage.updateSupportTicket(
          recentlyResolvedTicket.id,
          businessAccountId,
          { status: "closed" }
        );
        const autoResolvedResponse = await autoEscalationService.getAutoResolvedResponse(
          recentlyResolvedTicket.id,
          businessAccountId
        );
        if (autoResolvedResponse) {
          await aiLearningService.learnFromSuccessfulAutoResolution(
            businessAccountId,
            recentlyResolvedTicket.id,
            recentlyResolvedTicket.subject,
            autoResolvedResponse
          );
        }
      }
      if (feedback.isSatisfied === false) {
        const autoResolvedResponse = await autoEscalationService.getAutoResolvedResponse(
          recentlyResolvedTicket.id,
          businessAccountId
        );
        if (autoResolvedResponse) {
          await aiLearningService.learnFromFailedAutoResolution(
            businessAccountId,
            recentlyResolvedTicket.id,
            recentlyResolvedTicket.subject,
            autoResolvedResponse,
            customerMessage
          );
        }
      }
    } catch (error) {
      console.error("[FeedbackMonitor] Error monitoring post-resolution feedback:", error);
    }
  }
};
var feedbackMonitoringService = new FeedbackMonitoringService();

// server/chatService.ts
init_journeyService();

// server/services/journeyOrchestrator.ts
init_journeyService();
var VAGUE_RESPONSE_PATTERNS = [
  /^idk$/,
  /^dunno$/,
  /^maybe$/,
  /^later$/,
  /^hmm$/,
  /^uh$/,
  /^um$/,
  /i don'?t know/,
  /don'?t know/,
  /not sure/,
  /can'?t remember/,
  /don'?t remember/,
  /will tell you later/,
  /tell you later/,
  /later maybe/,
  /maybe later/,
  /^na$/,
  /^nvm$/,
  /never mind/
];
function isVagueResponse(message) {
  const normalized = message.toLowerCase().trim().replace(/[.,!?;:'"()\-…]/g, "").replace(/[^\w\s]/g, "").replace(/\s+/g, " ").trim();
  return VAGUE_RESPONSE_PATTERNS.some((pattern) => pattern.test(normalized));
}
var JourneyOrchestrator = class {
  /**
   * Helper method to get OpenAI client with business account API key
   */
  async getOpenAIClient(businessAccountId) {
    const storage2 = (await Promise.resolve().then(() => (init_storage(), storage_exports))).storage;
    const businessAccount = await storage2.getBusinessAccount(businessAccountId);
    const apiKey = businessAccount?.openaiApiKey || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OpenAI API key not configured for this business account");
    }
    const OpenAI9 = (await import("openai")).default;
    return new OpenAI9({ apiKey });
  }
  /**
   * ENGINE-DRIVEN MODE: Process user message through strict state machine
   * Returns a complete response if the engine handles it, or null to continue with AI
   */
  async processUserMessageEngineDriven(conversationId, userId, businessAccountId, userMessage) {
    try {
      const storage2 = (await Promise.resolve().then(() => (init_storage(), storage_exports))).storage;
      const journeyState = await journeyService.getOrStartJourney(conversationId, userId, businessAccountId, userMessage);
      if (!journeyState || journeyState.completed) {
        return { shouldBypassAI: false };
      }
      console.log("[Engine] Journey active - processing through state machine");
      const currentStep = await journeyService.getCurrentStep(conversationId);
      if (!currentStep) {
        await journeyService.completeJourney(conversationId);
        await this.captureLeadFromJourney(conversationId, journeyState, businessAccountId);
        return {
          shouldBypassAI: true,
          response: "Thank you! I've collected all the information I need. Our team will review your responses and get back to you soon.",
          isComplete: true
        };
      }
      const isFirstInteraction = journeyState.awaitingFirstUserResponse;
      if (isFirstInteraction) {
        await journeyService.markJourneyPrompted(conversationId);
        const rephrasedQuestion = await this.rephraseQuestion(currentStep.questionText || "", businessAccountId);
        return {
          shouldBypassAI: true,
          response: rephrasedQuestion
        };
      }
      const extraction = await this.extractEntityFromMessage(
        userMessage,
        currentStep,
        businessAccountId
      );
      console.log("[Engine] Extraction result:", extraction);
      const responseContext = await this.buildResponseContext(conversationId, journeyState, businessAccountId);
      if (extraction.is_refusal) {
        if (currentStep.isRequired === "true") {
          const naturalResponse2 = await this.generateNaturalResponse(
            "refusal",
            userMessage,
            currentStep.questionText || "",
            {
              isRequired: true,
              ...responseContext
            },
            businessAccountId
          );
          return {
            shouldBypassAI: true,
            response: naturalResponse2
          };
        } else {
          journeyState.responses.set(currentStep.id, "[SKIPPED: User declined]");
          console.log("[Engine] Optional step skipped due to refusal");
          await journeyService.advanceToNextStep(conversationId);
          const nextStep2 = await journeyService.getCurrentStep(conversationId);
          if (!nextStep2) {
            await journeyService.completeJourney(conversationId);
            return {
              shouldBypassAI: true,
              response: "Thank you! I've collected all the information I need.",
              isComplete: true
            };
          }
          const naturalResponse2 = await this.generateNaturalResponse(
            "skip",
            userMessage,
            nextStep2.questionText || "",
            {
              isRequired: false,
              ...responseContext
            },
            businessAccountId
          );
          return {
            shouldBypassAI: true,
            response: naturalResponse2
          };
        }
      }
      if (extraction.is_off_topic) {
        const naturalResponse2 = await this.generateNaturalResponse(
          "off_topic",
          userMessage,
          currentStep.questionText || "",
          {
            briefAnswer: extraction.brief_offtopic_answer || void 0,
            ...responseContext
          },
          businessAccountId
        );
        return {
          shouldBypassAI: true,
          response: naturalResponse2
        };
      }
      if (extraction.quality === "invalid" || extraction.quality === "needs_clarification" || !extraction.answer) {
        const naturalResponse2 = await this.generateNaturalResponse(
          "clarification",
          userMessage,
          currentStep.questionText || "",
          responseContext,
          businessAccountId
        );
        return {
          shouldBypassAI: true,
          response: naturalResponse2
        };
      }
      const validationResult = await this.validateAnswer(extraction.answer, currentStep);
      if (!validationResult.valid) {
        const naturalResponse2 = await this.generateNaturalResponse(
          "validation_error",
          userMessage,
          currentStep.questionText || "",
          {
            validationMessage: validationResult.message,
            ...responseContext
          },
          businessAccountId
        );
        return {
          shouldBypassAI: true,
          response: naturalResponse2
        };
      }
      const { db: db2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const { journeyResponses: journeyResponses3 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      journeyState.responses.set(currentStep.id, extraction.answer);
      try {
        await db2.insert(journeyResponses3).values({
          sessionId: journeyState.sessionId,
          journeyId: journeyState.journeyId,
          conversationId,
          stepId: currentStep.id,
          response: extraction.answer
        });
      } catch (error) {
        if (!error.message?.includes("duplicate")) {
          console.error("[Engine] Error saving response:", error);
        }
      }
      console.log("[Engine] Recorded answer:", extraction.answer);
      await this.captureLeadIncremental(conversationId, businessAccountId, currentStep, extraction.answer, journeyState);
      await journeyService.advanceToNextStep(conversationId);
      let nextStep = await journeyService.getCurrentStep(conversationId);
      if (!nextStep) {
        await journeyService.completeJourney(conversationId);
        return {
          shouldBypassAI: true,
          response: "Perfect! Thank you for providing all the information. Our team will review your responses and get in touch with you soon.",
          isComplete: true
        };
      }
      const naturalResponse = await this.generateNaturalResponse(
        "acknowledgment",
        userMessage,
        nextStep.questionText || "",
        responseContext,
        businessAccountId
      );
      return {
        shouldBypassAI: true,
        response: naturalResponse
      };
    } catch (error) {
      console.error("[Engine] Error in engine-driven journey:", error);
      return { shouldBypassAI: false };
    }
  }
  /**
   * Process a user message through the journey system
   * Returns journey response if journey is active, otherwise indicates normal flow should continue
   */
  async processUserMessage(conversationId, userId, businessAccountId, userMessage) {
    try {
      const journeyState = await journeyService.getOrStartJourney(conversationId, userId, businessAccountId, userMessage);
      if (!journeyState || journeyState.completed) {
        return { isJourneyActive: false };
      }
      const isFirstInteraction = journeyState.awaitingFirstUserResponse;
      console.log("[JourneyOrchestrator] Processing message - isFirstInteraction:", isFirstInteraction, "currentStepIndex:", journeyState.currentStepIndex);
      const wasTriggeredByKeyword = journeyState.triggeredByKeyword || false;
      if (!isFirstInteraction) {
        const stepBeingAnswered = await journeyService.getCurrentStep(conversationId);
        if (isVagueResponse(userMessage)) {
          console.log("[Quality Check] Vague response detected - AI should request clarification:", userMessage);
        }
      } else {
        console.log("[JourneyOrchestrator] This is the first interaction - AI will ask first question");
      }
      const currentStep = await journeyService.getCurrentStep(conversationId);
      console.log("[JourneyOrchestrator] Current step:", currentStep?.questionText?.substring(0, 50) || "null", "stepOrder:", currentStep?.stepOrder);
      if (isFirstInteraction && currentStep) {
        console.log("[JourneyOrchestrator] Marking journey as prompted (first question will be asked now)");
        await journeyService.markJourneyPrompted(conversationId);
      }
      if (currentStep) {
        console.log("[JourneyOrchestrator] Journey active with question:", currentStep.questionText?.substring(0, 50));
        return { isJourneyActive: true };
      } else {
        console.log("[JourneyOrchestrator] Journey completed - all questions answered");
        await journeyService.completeJourney(conversationId);
        return { isJourneyActive: false };
      }
    } catch (error) {
      console.error("[JourneyOrchestrator] Error processing user message:", error);
      return { isJourneyActive: false };
    }
  }
  /**
   * FEATURE 2: Smart Answer Inference
   * Extracts multiple pieces of information from a single user response
   * Returns map of stepId -> extracted answer
   */
  async extractMultipleAnswers(userMessage, conversationId, businessAccountId) {
    try {
      const journeyState = await journeyService.getJourneyState(conversationId);
      if (!journeyState || journeyState.completed) {
        return /* @__PURE__ */ new Map();
      }
      const storage2 = (await Promise.resolve().then(() => (init_storage(), storage_exports))).storage;
      const openai = await this.getOpenAIClient(businessAccountId);
      const allSteps = await storage2.getJourneySteps(journeyState.journeyId);
      const sortedSteps = allSteps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
      const remainingSteps = sortedSteps.slice(journeyState.currentStepIndex);
      if (remainingSteps.length === 0) {
        return /* @__PURE__ */ new Map();
      }
      const questionsToCheck = remainingSteps.slice(0, 5).map((step) => ({
        id: step.id,
        question: step.questionText
      }));
      const extractionPrompt = `Analyze the user's response and extract answers to multiple questions if present:

User Response: "${userMessage}"

Questions to check:
${questionsToCheck.map((q, i) => `${i + 1}. ${q.question}`).join("\n")}

For each question that can be answered from the user's response, extract the answer.
Respond with JSON:
{
  "extracted": [
    { "questionIndex": 0, "answer": "extracted answer" },
    ...
  ]
}

Only include questions that are CLEARLY answered in the response. Be strict.`;
      const extractionResponse = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert at extracting structured information from text. Always respond with valid JSON only."
          },
          {
            role: "user",
            content: extractionPrompt
          }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });
      const extraction = JSON.parse(extractionResponse.choices[0].message.content || '{"extracted": []}');
      const extractedAnswers = /* @__PURE__ */ new Map();
      if (extraction.extracted && Array.isArray(extraction.extracted)) {
        for (const item of extraction.extracted) {
          const questionIndex = item.questionIndex;
          if (questionIndex !== void 0 && questionIndex < questionsToCheck.length) {
            const stepId = questionsToCheck[questionIndex].id;
            extractedAnswers.set(stepId, item.answer);
          }
        }
      }
      if (extractedAnswers.size > 0) {
        console.log(`[Smart Inference] Extracted ${extractedAnswers.size} answers from single response`);
      }
      return extractedAnswers;
    } catch (error) {
      console.error("[Smart Inference] Error extracting multiple answers:", error);
      return /* @__PURE__ */ new Map();
    }
  }
  /**
   * FEATURE 3A: Check and Handle Duplicate Contacts
   * Analyzes conversation for contact info and checks if user is returning
   */
  async checkAndHandleDuplicateContact(conversationId, userId, businessAccountId) {
    try {
      const storage2 = (await Promise.resolve().then(() => (init_storage(), storage_exports))).storage;
      const openai = await this.getOpenAIClient(businessAccountId);
      const messages2 = await storage2.getMessagesByConversation(conversationId, businessAccountId);
      const conversationHistory = messages2.map((msg) => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`).join("\n");
      if (!conversationHistory.trim()) {
        return;
      }
      const extractionPrompt = `Extract contact information from the conversation if present:

Conversation:
${conversationHistory}

STRICT RULES:
- Only extract if the user EXPLICITLY provided an email address or phone number
- Do NOT extract names, usernames, or any other information
- Do NOT infer or guess contact details
- If the user only provided their name, return null for both fields

Look for:
- Email address (must be in format: user@domain.com)
- Phone number (any numeric contact number with optional country code, spaces, or dashes)

Respond with JSON:
{
  "email": "extracted email or null",
  "phone": "extracted phone or null"
}`;
      const extractionResponse = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert at extracting contact information. Always respond with valid JSON only."
          },
          {
            role: "user",
            content: extractionPrompt
          }
        ],
        temperature: 0.1,
        response_format: { type: "json_object" }
      });
      const extraction = JSON.parse(extractionResponse.choices[0].message.content || "{}");
      const { email, phone } = extraction;
      console.log("[Duplicate Detection] Extracted contact info:", { email, phone });
      if (!email && !phone) {
        console.log("[Duplicate Detection] No email/phone found - skipping duplicate check");
        return;
      }
      const existingLead = await this.checkDuplicateContact(businessAccountId, email, phone);
      if (existingLead) {
        console.log("[Duplicate Detection] Returning user detected - auto-filling contact info");
        const journeyState = await journeyService.getJourneyState(conversationId);
        if (!journeyState) return;
        const allSteps = await storage2.getJourneySteps(journeyState.journeyId);
        const { db: db2 } = await Promise.resolve().then(() => (init_db(), db_exports));
        const { journeyResponses: journeyResponses3 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
        for (const step of allSteps) {
          const questionLower = (step.questionText || "").toLowerCase();
          let autoFilledValue = null;
          if (questionLower.includes("name") && existingLead.name) {
            autoFilledValue = existingLead.name;
          } else if (questionLower.includes("email") && existingLead.email) {
            autoFilledValue = existingLead.email;
          } else if ((questionLower.includes("phone") || questionLower.includes("number")) && existingLead.phone) {
            autoFilledValue = existingLead.phone;
          }
          if (autoFilledValue) {
            journeyState.responses.set(step.id, autoFilledValue);
            try {
              await db2.insert(journeyResponses3).values({
                sessionId: journeyState.sessionId,
                journeyId: journeyState.journeyId,
                conversationId,
                stepId: step.id,
                response: autoFilledValue
              });
              console.log("[Duplicate Detection] Auto-filled:", step.questionText?.substring(0, 40), "\u2192", autoFilledValue);
            } catch (error) {
            }
          }
        }
      }
    } catch (error) {
      console.error("[Duplicate Detection] Error handling duplicate contact:", error);
    }
  }
  /**
   * FEATURE 3B: Duplicate Contact Detection Helper
   * Checks if user's contact details already exist in leads database
   * Returns existing lead data if found
   */
  async checkDuplicateContact(businessAccountId, email, phone) {
    try {
      if (!email && !phone) {
        return null;
      }
      const { db: db2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const { leads: leads3 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      const { or: or2, eq: eq5, and: and5 } = await import("drizzle-orm");
      const conditions = [eq5(leads3.businessAccountId, businessAccountId)];
      const contactConditions = [];
      if (email) {
        contactConditions.push(eq5(leads3.email, email));
      }
      if (phone) {
        contactConditions.push(eq5(leads3.phone, phone));
      }
      if (contactConditions.length > 0) {
        conditions.push(or2(...contactConditions));
      }
      const existingLeads = await db2.select().from(leads3).where(and5(...conditions)).limit(1);
      if (existingLeads.length > 0) {
        console.log("[Duplicate Detection] Found existing lead:", existingLeads[0].id);
        return existingLeads[0];
      }
      return null;
    } catch (error) {
      console.error("[Duplicate Detection] Error checking for duplicates:", error);
      return null;
    }
  }
  /**
   * AUTO-CAPTURE LEAD FROM JOURNEY RESPONSES
   * Extracts contact information from completed journey and creates/updates lead
   */
  async captureLeadFromJourney(conversationId, journeyState, businessAccountId) {
    try {
      if (journeyState.leadId) {
        console.log("[Lead Capture] Journey already has lead - ensuring completeness");
        return;
      }
      const { db: db2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const { leads: leads3, journeyResponses: journeyResponses3, journeySteps: journeySteps2 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      const { eq: eq5, and: and5 } = await import("drizzle-orm");
      const responses = await db2.select({
        response: journeyResponses3.response,
        fieldName: journeySteps2.fieldName,
        questionType: journeySteps2.questionType
      }).from(journeyResponses3).innerJoin(journeySteps2, eq5(journeyResponses3.stepId, journeySteps2.id)).where(eq5(journeyResponses3.sessionId, journeyState.sessionId));
      console.log("[Lead Capture] Journey responses:", responses);
      let name = null;
      let phone = null;
      let email = null;
      for (const resp of responses) {
        const fieldName = resp.fieldName?.toLowerCase();
        if (fieldName === "name" || fieldName === "fullname" || fieldName === "full_name") {
          name = resp.response;
        } else if (fieldName === "phone" || fieldName === "contact" || fieldName === "mobile") {
          phone = resp.response;
        } else if (fieldName === "email") {
          email = resp.response;
        }
      }
      if (!name && !phone) {
        console.log("[Lead Capture] No contact information found in journey responses - skipping lead creation");
        return;
      }
      console.log("[Lead Capture] Extracted from journey:", { name, phone, email });
      const existingLeads = await db2.select().from(leads3).where(
        and5(
          eq5(leads3.businessAccountId, businessAccountId),
          eq5(leads3.conversationId, conversationId)
        )
      ).limit(1);
      if (existingLeads.length > 0) {
        const updateData = {};
        if (name) updateData.name = name;
        if (phone) updateData.phone = phone;
        if (email) updateData.email = email;
        await db2.update(leads3).set({
          ...updateData,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq5(leads3.id, existingLeads[0].id));
        console.log("[Lead Capture] \u2713 Updated existing lead:", existingLeads[0].id);
      } else {
        const newLead = await db2.insert(leads3).values({
          businessAccountId,
          conversationId,
          name: name || "Unknown",
          phone: phone || null,
          email: email || null,
          message: `Journey: ${journeyState.journeyId}`
        }).returning();
        console.log("[Lead Capture] \u2713 Created new lead from journey:", newLead[0].id);
      }
    } catch (error) {
      console.error("[Lead Capture] Error capturing lead from journey:", error);
    }
  }
  /**
   * INSTANT PROGRESSIVE LEAD CAPTURE (AI-POWERED)
   * Uses AI to detect name/phone/email in ANY journey response
   * No field configuration needed - automatically captures contact info!
   */
  async captureLeadIncremental(conversationId, businessAccountId, step, answer, journeyState) {
    try {
      const openai = await this.getOpenAIClient(businessAccountId);
      const detectionPrompt = `Analyze this user response and detect if it contains contact information.

Question asked: "${step.questionText}"
User's answer: "${answer}"

Extract ONLY if explicitly provided by the user:
- name: Full name if present (first name, last name, or full name)
- phone: Phone number if present (any format)
- email: Email address if present

Rules:
- Only extract if the user ACTUALLY provided it in their answer
- Do NOT infer or guess
- For phone: accept any numeric format (with or without country code, spaces, dashes)
- For name: accept any name format (first only, last only, or full)
- Return null if that field was not provided

Respond with JSON:
{
  "name": "extracted name or null",
  "phone": "extracted phone or null", 
  "email": "extracted email or null"
}`;
      const detectionResponse = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert at extracting contact information. Always respond with valid JSON only."
          },
          {
            role: "user",
            content: detectionPrompt
          }
        ],
        temperature: 0.1,
        response_format: { type: "json_object" }
      });
      const detected = JSON.parse(detectionResponse.choices[0].message.content || "{}");
      const { name, phone, email } = detected;
      if (!name && !phone && !email) {
        return;
      }
      console.log(`[Lead Capture] \u{1F514} AI detected contact info: ${name ? "name" : ""} ${phone ? "phone" : ""} ${email ? "email" : ""}`.trim());
      const { db: db2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const { leads: leads3 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      const { eq: eq5, and: and5, or: or2 } = await import("drizzle-orm");
      const normalizePhone = (phoneNum) => {
        const cleaned = phoneNum.replace(/[^\d+]/g, "");
        return cleaned.startsWith("+") ? cleaned : cleaned.replace(/\+/g, "");
      };
      const updateData = {};
      if (name) updateData.name = name.trim();
      if (phone) updateData.phone = normalizePhone(phone);
      if (email) updateData.email = email.toLowerCase().trim();
      if (journeyState.leadId) {
        await db2.update(leads3).set({
          ...updateData,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq5(leads3.id, journeyState.leadId));
        console.log(`[Lead Capture] \u2713 Updated existing journey lead: ${journeyState.leadId}`);
        return;
      }
      if (email || phone) {
        const conditions = [eq5(leads3.businessAccountId, businessAccountId)];
        const contactConditions = [];
        if (email && updateData.email) {
          contactConditions.push(eq5(leads3.email, updateData.email));
        }
        if (phone && updateData.phone) {
          contactConditions.push(eq5(leads3.phone, updateData.phone));
        }
        if (contactConditions.length > 0) {
          conditions.push(or2(...contactConditions));
        }
        const existingLeads = await db2.select().from(leads3).where(and5(...conditions)).limit(1);
        if (existingLeads.length > 0) {
          await db2.update(leads3).set({
            ...updateData,
            updatedAt: /* @__PURE__ */ new Date()
          }).where(eq5(leads3.id, existingLeads[0].id));
          journeyState.leadId = existingLeads[0].id;
          console.log(`[Lead Capture] \u2713 Updated duplicate lead: ${existingLeads[0].id}`);
          return;
        }
      }
      const conversationLeads = await db2.select().from(leads3).where(
        and5(
          eq5(leads3.businessAccountId, businessAccountId),
          eq5(leads3.conversationId, conversationId)
        )
      ).limit(1);
      if (conversationLeads.length > 0) {
        await db2.update(leads3).set({
          ...updateData,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq5(leads3.id, conversationLeads[0].id));
        journeyState.leadId = conversationLeads[0].id;
        console.log(`[Lead Capture] \u2713 Updated conversation lead: ${conversationLeads[0].id}`);
        return;
      }
      const newLead = await db2.insert(leads3).values({
        businessAccountId,
        conversationId,
        name: updateData.name || "Unknown",
        phone: updateData.phone || null,
        email: updateData.email || null,
        message: `Journey: ${journeyState.journeyId}`
      }).returning();
      journeyState.leadId = newLead[0].id;
      console.log(`[Lead Capture] \u2713 Created new lead instantly: ${newLead[0].id}`);
    } catch (error) {
      console.error("[Lead Capture] Error in incremental capture:", error);
    }
  }
  /**
   * INTELLIGENT QUESTION SKIPPING
   * Analyzes conversation history using AI to auto-fill journey questions
   * that have already been answered in natural conversation
   * 
   * @param currentUserMessage - Include the current message even if not yet saved to DB (for keyword-triggered journeys)
   */
  async skipAlreadyAnsweredQuestions(conversationId, userId, businessAccountId, currentUserMessage) {
    try {
      const journeyState = await journeyService.getJourneyState(conversationId);
      if (!journeyState || journeyState.completed) {
        return;
      }
      const storage2 = (await Promise.resolve().then(() => (init_storage(), storage_exports))).storage;
      const openai = await this.getOpenAIClient(businessAccountId);
      const messages2 = await storage2.getMessagesByConversation(conversationId, businessAccountId);
      const recentMessages = messages2.slice(-20);
      if (currentUserMessage) {
        recentMessages.push({
          role: "user",
          content: currentUserMessage,
          createdAt: /* @__PURE__ */ new Date()
        });
      }
      if (recentMessages.length === 0) {
        console.log("[Journey Skip] No conversation history - cannot skip questions");
        return;
      }
      const conversationHistory = recentMessages.map((msg) => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`).join("\n");
      const allSteps = await storage2.getJourneySteps(journeyState.journeyId);
      const sortedSteps = allSteps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
      let skippedCount = 0;
      const maxSkips = 10;
      while (journeyState.currentStepIndex < sortedSteps.length && skippedCount < maxSkips) {
        const currentStep = sortedSteps[journeyState.currentStepIndex];
        console.log("[Journey Skip] Checking if question already answered:", currentStep.questionText?.substring(0, 60));
        let previouslyCollectedData = "";
        if (journeyState.responses.size > 0) {
          const previousResponses = Array.from(journeyState.responses.entries()).map(([stepId, response]) => `- ${response}`).join("\n");
          previouslyCollectedData = `

Previously Collected Information:
${previousResponses}`;
        }
        const analysisPrompt = `Analyze the conversation history and previously collected data below to determine if the following question has already been answered:

Question: "${currentStep.questionText}"

Conversation History:
${conversationHistory}${previouslyCollectedData}

IMPORTANT RULES:
1. If the question asks for contact details (name, email, phone number) and you can find this information in either the conversation OR previously collected data, mark it as answered.
2. EXCEPTION: If the question asks specifically for "WhatsApp number", only mark as answered if a WhatsApp number was explicitly provided. A regular phone number does NOT count as a WhatsApp number.
3. Be strict - only mark as answered if the information is explicitly present.

If the answer to this question can be clearly inferred from the available information, respond with JSON:
{
  "answered": true,
  "answer": "the extracted answer"
}

If the question has NOT been answered, respond with JSON:
{
  "answered": false
}
`;
        const analysisResponse = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: "You are an expert at analyzing conversations and extracting information. Always respond with valid JSON only."
            },
            {
              role: "user",
              content: analysisPrompt
            }
          ],
          temperature: 0.3,
          response_format: { type: "json_object" }
        });
        const analysis = JSON.parse(analysisResponse.choices[0].message.content || '{"answered": false}');
        if (analysis.answered && analysis.answer) {
          console.log("[Journey Skip] \u2713 Answer found in history:", analysis.answer.substring(0, 60));
          journeyState.responses.set(currentStep.id, analysis.answer);
          try {
            const { db: db2 } = await Promise.resolve().then(() => (init_db(), db_exports));
            const { journeyResponses: journeyResponses3 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
            await db2.insert(journeyResponses3).values({
              sessionId: journeyState.sessionId,
              journeyId: journeyState.journeyId,
              conversationId,
              stepId: currentStep.id,
              response: analysis.answer
            });
          } catch (error) {
            console.error("[Journey Skip] Error storing auto-filled response:", error);
          }
          journeyState.currentStepIndex++;
          skippedCount++;
          const dbSession = await storage2.getJourneySessionByConversationId(conversationId);
          if (dbSession) {
            await storage2.updateJourneySession(dbSession.id, {
              currentStepIndex: journeyState.currentStepIndex
            });
          }
        } else {
          console.log("[Journey Skip] Question not yet answered - will ask user");
          break;
        }
      }
      if (skippedCount > 0) {
        console.log(`[Journey Skip] Skipped ${skippedCount} questions using conversation memory`);
      }
    } catch (error) {
      console.error("[Journey Skip] Error during intelligent question skipping:", error);
    }
  }
  /**
   * Check if a journey is currently active for a conversation
   */
  async isJourneyActive(conversationId) {
    try {
      const journeyState = await journeyService.getJourneyState(conversationId);
      return journeyState !== null && !journeyState.completed;
    } catch (error) {
      console.error("[JourneyOrchestrator] Error checking journey state:", error);
      return false;
    }
  }
  /**
   * Get the current journey step question without advancing
   */
  async getCurrentQuestion(conversationId) {
    try {
      const currentStep = await journeyService.getCurrentStep(conversationId);
      return currentStep?.questionText || null;
    } catch (error) {
      console.error("[JourneyOrchestrator] Error getting current question:", error);
      return null;
    }
  }
  /**
   * Manually start a specific journey
   */
  async startJourney(conversationId, userId, businessAccountId, journeyId) {
    try {
      const state = await journeyService.startJourney(conversationId, userId, businessAccountId, journeyId);
      if (!state) {
        return null;
      }
      const firstStep = await journeyService.getCurrentStep(conversationId);
      return firstStep?.questionText || null;
    } catch (error) {
      console.error("[JourneyOrchestrator] Error starting journey:", error);
      return null;
    }
  }
  /**
   * Stop/reset the current journey
   */
  async stopJourney(conversationId) {
    try {
      await journeyService.resetJourney(conversationId);
    } catch (error) {
      console.error("[JourneyOrchestrator] Error stopping journey:", error);
    }
  }
  /**
   * ENGINE HELPER: Extract entity from user message using strict JSON schema
   */
  async extractEntityFromMessage(userMessage, currentStep, businessAccountId) {
    try {
      const openai = await this.getOpenAIClient(businessAccountId);
      const extractionPrompt = `You are analyzing a user's response to extract information.

Current Question: "${currentStep.questionText}"
User's Response: "${userMessage}"

Your job is to ONLY extract the answer to the current question from the user's response.

Analyze the response and provide:
1. answer: The extracted value (name, email, phone, choice, etc.) - ONLY if it answers the current question
2. is_off_topic: true if the user is asking about something unrelated to the current question
3. is_refusal: true if the user is declining to answer (e.g., "no", "skip", "I don't want to share")
4. quality: "valid" if answer is clear and complete, "needs_clarification" if vague, "invalid" if no answer
5. brief_offtopic_answer: If off-topic, provide a very brief (1 sentence) answer to their question, or null

STRICT RULES:
- Only extract information that directly answers the current question
- If user asks something else, mark is_off_topic=true
- Be strict about quality - require clear, specific answers
- Detect refusals accurately

Respond with ONLY valid JSON matching this exact schema:
{
  "answer": "extracted value or null",
  "is_off_topic": false,
  "is_refusal": false,
  "quality": "valid",
  "brief_offtopic_answer": null
}`;
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a strict entity extractor. Respond only with valid JSON. Temperature is low to ensure consistency."
          },
          {
            role: "user",
            content: extractionPrompt
          }
        ],
        temperature: 0.2,
        response_format: { type: "json_object" }
      });
      const extraction = JSON.parse(response.choices[0].message.content || "{}");
      return {
        answer: extraction.answer || null,
        is_off_topic: extraction.is_off_topic || false,
        is_refusal: extraction.is_refusal || false,
        quality: extraction.quality || "invalid",
        brief_offtopic_answer: extraction.brief_offtopic_answer || null
      };
    } catch (error) {
      console.error("[Engine] Error extracting entity:", error);
      return {
        answer: null,
        is_off_topic: false,
        is_refusal: false,
        quality: "invalid",
        brief_offtopic_answer: null
      };
    }
  }
  /**
   * ENGINE HELPER: Rephrase question naturally using AI (NLG)
   */
  async rephraseQuestion(question, businessAccountId) {
    try {
      const openai = await this.getOpenAIClient(businessAccountId);
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You rephrase questions to sound natural and conversational while keeping the same meaning. Keep it brief and friendly."
          },
          {
            role: "user",
            content: `Rephrase this question naturally: "${question}"`
          }
        ],
        temperature: 0.7,
        max_tokens: 100
      });
      return response.choices[0].message.content?.trim() || question;
    } catch (error) {
      console.error("[Engine] Error rephrasing question:", error);
      return question;
    }
  }
  /**
   * ENGINE HELPER: Build context for natural response generation
   */
  async buildResponseContext(conversationId, journeyState, businessAccountId) {
    try {
      const storage2 = (await Promise.resolve().then(() => (init_storage(), storage_exports))).storage;
      const businessAccount = await storage2.getBusinessAccount(businessAccountId);
      const answers = [];
      if (journeyState && journeyState.responses && journeyState.journeyId) {
        const journey = await storage2.getJourney(journeyState.journeyId, businessAccountId);
        const steps = journey ? await storage2.getJourneySteps(journeyState.journeyId) : [];
        for (const [stepId, answer] of journeyState.responses.entries()) {
          if (answer && !answer.startsWith("[SKIPPED")) {
            const step = steps.find((s) => s.id === stepId);
            if (step) {
              answers.push(`Q: ${step.questionText}
A: ${answer}`);
            }
          }
        }
      }
      return {
        journeyName: journeyState?.journeyName || "",
        businessName: businessAccount?.name || "",
        previousAnswers: answers.length > 0 ? answers.join("\n\n") : ""
      };
    } catch (error) {
      console.error("[Engine] Error building response context:", error);
      return {
        journeyName: "",
        businessName: "",
        previousAnswers: ""
      };
    }
  }
  /**
   * ENGINE HELPER: Generate natural AI response for any journey situation
   * This ensures responses sound conversational, not templated
   */
  async generateNaturalResponse(situation, userMessage, currentQuestion, context, businessAccountId) {
    try {
      const openai = await this.getOpenAIClient(businessAccountId);
      const businessContext = context.businessName ? `You are assisting ${context.businessName}` : "You are a helpful assistant";
      const journeyContext = context.journeyName ? ` collecting information for: ${context.journeyName}` : "";
      const previousContext = context.previousAnswers ? `

Previous conversation:
${context.previousAnswers}` : "";
      let situationPrompt = "";
      switch (situation) {
        case "refusal":
          situationPrompt = context.isRequired ? `The user declined to answer a REQUIRED question. Generate a warm, understanding response that:
1. Acknowledges their hesitation genuinely
2. Briefly explains why this specific information helps (be specific to the question)
3. Gently encourages them to share
4. Re-asks the question naturally
Vary your phrasing - never sound like a template. Be conversational and empathetic.` : `The user declined an OPTIONAL question. Generate a brief, positive response that says it's totally fine to skip, then smoothly transition to the next question. Keep it light.`;
          break;
        case "off_topic":
          situationPrompt = `The user asked something unrelated to the current question flow. ${context.briefAnswer ? `Answer their question: "${context.briefAnswer}"` : "Politely acknowledge their question."} Then naturally guide them back to continue the information collection. Don't sound robotic - be conversational.`;
          break;
        case "clarification":
          situationPrompt = `The user's answer was unclear or incomplete. Ask them to clarify in a friendly way. Reference what they said ("${userMessage}") and gently prompt for more detail. Keep it encouraging, not critical.`;
          break;
        case "validation_error":
          situationPrompt = `The user provided info in the wrong format. ${context.validationMessage || "Explain the issue gently."} Ask them to try again without making them feel bad about the mistake. Be helpful and supportive.`;
          break;
        case "acknowledgment":
          const skippedContext = context.skippedInfo ? `

IMPORTANT: You already have some information from earlier in the conversation: ${context.skippedInfo}. Mention this briefly to show you remember, then ask the current question.` : "";
          const acknowledgments = [
            "Great!",
            "Perfect!",
            "Thank you!",
            "Got it!",
            "Wonderful!",
            "Excellent!",
            "Noted!",
            "Understood!",
            "Fantastic!",
            "Brilliant!",
            "Nice!",
            "Thanks!"
          ];
          const randomAck = acknowledgments[Math.floor(Math.random() * acknowledgments.length)];
          situationPrompt = `The user gave a valid answer. Start with "${randomAck}" then smoothly ask the next question. Keep it natural and flowing.${skippedContext}`;
          break;
        case "skip":
          situationPrompt = `The user skipped an optional question. Say something brief like "No problem!" or "That's fine!" then smoothly move to the next question. Keep it positive and flowing.`;
          break;
      }
      const fullSystemPrompt = `${businessContext}${journeyContext}.${previousContext}

${situationPrompt}`;
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: fullSystemPrompt
          },
          {
            role: "user",
            content: `Current question we need to ask: "${currentQuestion}"

User just said: "${userMessage}"

Generate your response:`
          }
        ],
        temperature: 0.8,
        // Higher for more variation
        max_tokens: 150
      });
      return response.choices[0].message.content?.trim() || currentQuestion;
    } catch (error) {
      console.error("[Engine] Error generating natural response:", error);
      return currentQuestion;
    }
  }
  /**
   * ENGINE HELPER: Validate answer format (email, phone, etc.)
   */
  async validateAnswer(answer, step) {
    const questionLower = (step.questionText || "").toLowerCase();
    if (questionLower.includes("email")) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(answer)) {
        return {
          valid: false,
          message: "That doesn't look like a valid email address. Could you provide a valid email (e.g., name@example.com)?"
        };
      }
    }
    if (questionLower.includes("phone") || questionLower.includes("number") || questionLower.includes("whatsapp")) {
      const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
      if (!phoneRegex.test(answer)) {
        return {
          valid: false,
          message: "That doesn't look like a valid phone number. Could you provide your phone number with digits only?"
        };
      }
    }
    return { valid: true };
  }
};
var journeyOrchestrator = new JourneyOrchestrator();

// server/chatService.ts
var activeConversations = /* @__PURE__ */ new Map();
var ChatService = class {
  // Get or create a conversation for the current session
  async getOrCreateConversation(context) {
    const sessionKey = `${context.userId}_${context.businessAccountId}`;
    let conversationId = activeConversations.get(sessionKey);
    if (!conversationId) {
      const conversationTitle = context.customerName || "Anonymous";
      const conversation = await storage.createConversation({
        businessAccountId: context.businessAccountId,
        title: conversationTitle
      });
      conversationId = conversation.id;
      activeConversations.set(sessionKey, conversationId);
      console.log("[Chat] Created new conversation:", conversationId, "for:", conversationTitle);
    }
    return conversationId;
  }
  // Store message in database
  async storeMessageInDB(conversationId, role, content) {
    try {
      await storage.createMessage({
        conversationId,
        role,
        content
      });
      await storage.updateConversationTimestamp(conversationId);
    } catch (error) {
      console.error("[Chat] Error storing message in DB:", error);
    }
  }
  // Helper method to detect if AI response is a deflection/generic response
  isDeflectionResponse(response) {
    const deflectionPatterns = [
      /I (focus on|specialize in|am here to help).*(products|services|offerings)/i,
      /I don't have (information|details|data) (about|on)/i,
      /I (can't|cannot) (answer|help with|provide information)/i,
      /please let me know if.*(interested|questions)/i,
      /not (sure|certain) (about|how to)/i,
      /that's (outside|beyond) my (knowledge|expertise)/i,
      /I'm (not|unable to) (familiar|aware)/i,
      /don't (know|understand) (about|what)/i
    ];
    return deflectionPatterns.some((pattern) => pattern.test(response));
  }
  // Helper method to auto-categorize questions
  categorizeQuestion(question) {
    const lowerQuestion = question.toLowerCase();
    if (lowerQuestion.includes("price") || lowerQuestion.includes("cost") || lowerQuestion.includes("how much")) {
      return "Pricing";
    }
    if (lowerQuestion.includes("feature") || lowerQuestion.includes("what is") || lowerQuestion.includes("what are")) {
      return "Features";
    }
    if (lowerQuestion.includes("how") || lowerQuestion.includes("setup") || lowerQuestion.includes("configure")) {
      return "Technical";
    }
    if (lowerQuestion.includes("when") || lowerQuestion.includes("delivery") || lowerQuestion.includes("shipping")) {
      return "Logistics";
    }
    return "General";
  }
  // Helper method to save unanswered question to Question Bank
  async saveToQuestionBank(businessAccountId, conversationId, userMessage, aiResponse, messageId) {
    try {
      await storage.createQuestionBankEntry({
        businessAccountId,
        conversationId,
        messageId: messageId || null,
        question: userMessage,
        aiResponse,
        userContext: null,
        status: "new",
        category: this.categorizeQuestion(userMessage),
        confidenceScore: null
      });
      console.log("[Question Bank] Auto-saved unanswered question:", userMessage.substring(0, 50));
    } catch (error) {
      console.error("[Question Bank] Error saving to question bank:", error);
    }
  }
  // DISABLED: Auto-detection removed - AI handles all contact information capture
  // The AI is now instructed to proactively identify and capture contact info after every user message
  async autoDetectAndCaptureLead(userMessage, conversationId, businessAccountId) {
    return;
    try {
      const cleanedMessage = userMessage.replace(/[\s\-\(\)\.]/g, "");
      const phonePattern = /^\+?\d{8,15}$/;
      const phoneMatch = phonePattern.test(cleanedMessage) ? cleanedMessage : null;
      console.log("[Auto Lead Capture] Checking message:", userMessage, "| Cleaned:", cleanedMessage, "| Phone match:", !!phoneMatch);
      const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
      const emailMatch = userMessage.match(emailPattern);
      let detectedName = null;
      const myNameIsPattern = /\bmy name is\s+(.+)/i;
      const match = userMessage.match(myNameIsPattern);
      if (match && match[1]) {
        const afterNameIs = match[1].trim();
        const tokens = afterNameIs.split(/[^a-z'-]+/i).filter((t) => t.length > 0);
        if (tokens.length > 0) {
          const firstToken = tokens[0];
          const secondToken = tokens.length > 1 ? tokens[1] : null;
          const nonNameWords = ["i", "am", "interested", "looking", "need", "want", "have"];
          if (!nonNameWords.includes(firstToken.toLowerCase())) {
            let nameParts = [firstToken];
            if (secondToken && !nonNameWords.includes(secondToken.toLowerCase()) && secondToken.length >= 2) {
              nameParts.push(secondToken);
            }
            detectedName = nameParts.map(
              (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
            ).join(" ");
          }
        }
      }
      const detectedPhone = phoneMatch ? phoneMatch.replace(/[^0-9+]/g, "") : null;
      const detectedEmail = emailMatch ? emailMatch[0] : null;
      if (!detectedPhone && !detectedEmail && !detectedName) {
        return;
      }
      console.log("[Auto Lead Capture] Detected contact info:", {
        phone: detectedPhone,
        email: detectedEmail,
        name: detectedName
      });
      let requiredFields = [];
      try {
        const widgetSettings2 = await storage.getWidgetSettings(businessAccountId);
        if (widgetSettings2?.leadTrainingConfig) {
          const leadConfig = widgetSettings2.leadTrainingConfig;
          if (leadConfig.fields && Array.isArray(leadConfig.fields)) {
            const supportedFieldIds = ["name", "email", "phone", "mobile", "whatsapp"];
            requiredFields = leadConfig.fields.filter((f) => f && f.enabled === true && f.required === true).map((f) => f.id).filter((id) => supportedFieldIds.includes(id));
            const rawRequiredFields = leadConfig.fields.filter((f) => f && f.enabled === true && f.required === true).map((f) => f.id);
            const unsupportedFields = rawRequiredFields.filter((id) => !supportedFieldIds.includes(id));
            if (unsupportedFields.length > 0) {
              console.warn(`[Auto Lead Capture] Ignoring unsupported required fields: ${unsupportedFields.join(", ")}`);
            }
          }
        }
      } catch (error) {
        console.error("[Auto Lead Capture] Error loading leadTrainingConfig:", error);
      }
      const existingLead = await storage.getLeadByConversation(conversationId, businessAccountId);
      if (existingLead) {
        const updateData = {};
        if (detectedPhone && (!existingLead.phone || existingLead.phone !== detectedPhone)) {
          updateData.phone = detectedPhone;
        }
        if (detectedEmail && (!existingLead.email || existingLead.email !== detectedEmail)) {
          updateData.email = detectedEmail;
        }
        if (detectedName && (!existingLead.name || existingLead.name === "Anonymous")) {
          updateData.name = detectedName;
        }
        if (Object.keys(updateData).length > 0) {
          await storage.updateLead(existingLead.id, businessAccountId, updateData);
          console.log(`[Auto Lead Capture] Updated lead ${existingLead.id} with:`, updateData);
          const newTitle = updateData.name || detectedName || existingLead.name || detectedPhone || existingLead.phone || detectedEmail || "Anonymous";
          if (newTitle !== "Anonymous") {
            await storage.updateConversationTitle(conversationId, businessAccountId, newTitle);
          }
        }
      } else {
        const fieldMap = {
          name: detectedName,
          email: detectedEmail,
          phone: detectedPhone,
          mobile: detectedPhone,
          // phone satisfies mobile requirement
          whatsapp: detectedPhone
          // phone satisfies whatsapp requirement
        };
        const missingFields = requiredFields.filter((fieldId) => {
          const fieldValue = fieldMap[fieldId];
          return !fieldValue || fieldValue.trim() === "";
        });
        if (missingFields.length > 0) {
          console.log(`[Auto Lead Capture] Skipping lead creation - missing required fields: ${missingFields.join(", ")}`);
          console.log(`[Auto Lead Capture] Detected: ${[detectedName && "name", detectedPhone && "phone", detectedEmail && "email"].filter(Boolean).join(", ")}`);
          return;
        }
        if (detectedPhone || detectedEmail || detectedName) {
          const newLead = await storage.createLead({
            businessAccountId,
            name: detectedName || null,
            email: detectedEmail || null,
            phone: detectedPhone || null,
            message: "Via Chat",
            conversationId
          });
          console.log(`[Auto Lead Capture] Created new lead ${newLead.id} with:`, {
            name: detectedName,
            phone: detectedPhone,
            email: detectedEmail
          });
          const newTitle = detectedName || detectedPhone || detectedEmail || "Anonymous";
          if (newTitle !== "Anonymous") {
            await storage.updateConversationTitle(conversationId, businessAccountId, newTitle);
          }
        }
      }
    } catch (error) {
      console.error("[Auto Lead Capture] Error:", error);
    }
  }
  async processMessage(userMessage, context) {
    try {
      const conversationId = await this.getOrCreateConversation(context);
      await this.autoDetectAndCaptureLead(userMessage, conversationId, context.businessAccountId);
      if (!context.journeyConversationalGuidelines) {
        const activeJourneyState = await journeyService.getJourneyState(conversationId);
        if (activeJourneyState && !activeJourneyState.completed) {
          const journey = await storage.getJourney(activeJourneyState.journeyId, context.businessAccountId);
          if (journey && journey.conversationalGuidelines) {
            try {
              const instructions = JSON.parse(journey.conversationalGuidelines);
              if (Array.isArray(instructions) && instructions.length > 0) {
                context.journeyConversationalGuidelines = instructions.map((inst, index) => `${index + 1}. ${inst.text}`).join("\n");
              }
            } catch {
              context.journeyConversationalGuidelines = journey.conversationalGuidelines;
            }
          }
        }
      }
      const history = conversationMemory.getConversationHistory(context.userId);
      conversationMemory.storeMessage(context.userId, "user", userMessage);
      await this.storeMessageInDB(conversationId, "user", userMessage);
      const engineResult = await journeyOrchestrator.processUserMessageEngineDriven(
        conversationId,
        context.userId,
        context.businessAccountId,
        userMessage
      );
      if (engineResult.shouldBypassAI && engineResult.response) {
        console.log("[Chat] Engine-driven journey handled message - bypassing AI");
        conversationMemory.storeMessage(context.userId, "assistant", engineResult.response);
        await this.storeMessageInDB(conversationId, "assistant", engineResult.response);
        return engineResult.response;
      }
      const journeyResult = await journeyOrchestrator.processUserMessage(
        conversationId,
        context.userId,
        context.businessAccountId,
        userMessage
      );
      let systemContext = await this.buildEnrichedContext(context);
      const [businessAccount, widgetSettings2] = await Promise.all([
        storage.getBusinessAccount(context.businessAccountId),
        storage.getWidgetSettings(context.businessAccountId)
      ]);
      const appointmentsEnabled = businessAccount?.appointmentsEnabled === "true" && widgetSettings2?.appointmentBookingEnabled === "true";
      const isJourneyActive = journeyResult.isJourneyActive;
      const relevantTools = selectRelevantTools(userMessage, appointmentsEnabled, isJourneyActive);
      const aiResponse = await llamaService.generateToolAwareResponse(
        userMessage,
        relevantTools,
        history,
        systemContext,
        context.personality || "friendly",
        context.openaiApiKey || void 0
      );
      console.log("[Chat] User message:", userMessage);
      console.log("[Chat] Tool calls received:", aiResponse.tool_calls ? aiResponse.tool_calls.length : 0);
      if (aiResponse.tool_calls) {
        aiResponse.tool_calls.forEach((tc) => {
          console.log("[Chat] Tool:", tc.function.name, "Args:", tc.function.arguments);
        });
      }
      if (aiResponse.tool_calls && aiResponse.tool_calls.length > 0) {
        const result = await this.handleToolCalls(aiResponse, context, userMessage, relevantTools, appointmentsEnabled);
        return result.response;
      }
      const responseContent = aiResponse.content || "I apologize, but I could not generate a response.";
      conversationMemory.storeMessage(context.userId, "assistant", responseContent);
      await this.storeMessageInDB(conversationId, "assistant", responseContent);
      await feedbackMonitoringService.monitorPostResolutionFeedback(
        context.businessAccountId,
        conversationId,
        userMessage
      );
      await this.checkAutoEscalation(conversationId, context.businessAccountId, userMessage, responseContent);
      await this.detectAndLogUnansweredQuestion(
        conversationId,
        context.businessAccountId,
        userMessage,
        responseContent
      );
      return responseContent;
    } catch (error) {
      console.error("Chat service error:", error);
      return "I'm having trouble processing your request right now. Please try again.";
    }
  }
  async detectAndLogUnansweredQuestion(conversationId, businessAccountId, userQuestion, aiResponse) {
    try {
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      if (businessAccount?.questionBankEnabled !== "true") {
        return;
      }
      const lowConfidencePatterns = [
        /i don't (know|have|understand)/i,
        /i('m| am) (not sure|unable|sorry)/i,
        /i (can't|cannot) (help|assist|answer)/i,
        /i don't have (that|this|enough) information/i,
        /please (contact|reach out|get in touch)/i,
        /i apologize.*(couldn't|can't|cannot)/i,
        /unfortunately.*(don't|can't|cannot)/i,
        /i'm having trouble/i,
        /i don't appear to have/i,
        /not able to (find|locate|help)/i
      ];
      const isLowConfidence = lowConfidencePatterns.some((pattern) => pattern.test(aiResponse));
      if (!isLowConfidence) {
        return;
      }
      let confidenceScore = 0.3;
      if (aiResponse.length < 50) confidenceScore = 0.2;
      if (aiResponse.includes("I apologize")) confidenceScore = 0.25;
      if (aiResponse.includes("I'm not sure")) confidenceScore = 0.15;
      if (aiResponse.includes("I don't know")) confidenceScore = 0.1;
      let category = "general";
      if (/price|cost|payment|fee/i.test(userQuestion)) category = "pricing";
      else if (/product|item|sell|buy/i.test(userQuestion)) category = "product";
      else if (/shipping|deliver|ship/i.test(userQuestion)) category = "shipping";
      else if (/return|refund|exchange/i.test(userQuestion)) category = "returns";
      else if (/support|help|problem|issue/i.test(userQuestion)) category = "support";
      else if (/account|login|password/i.test(userQuestion)) category = "account";
      await storage.createQuestionBankEntry({
        businessAccountId,
        conversationId,
        messageId: null,
        question: userQuestion,
        aiResponse,
        userContext: null,
        status: "new",
        category,
        confidenceScore: confidenceScore.toString()
      });
      console.log("[Question Bank] Auto-logged low-confidence response:", {
        question: userQuestion.substring(0, 50),
        category,
        confidenceScore
      });
    } catch (error) {
      console.error("[Question Bank] Error auto-logging question:", error);
    }
  }
  async handleToolCalls(aiResponse, context, userMessage, relevantTools, appointmentsEnabled) {
    const conversationId = await this.getOrCreateConversation(context);
    const updatedHistory = conversationMemory.getConversationHistory(context.userId);
    const messages2 = [
      ...updatedHistory,
      { role: "assistant", content: aiResponse.content || "", tool_calls: aiResponse.tool_calls }
    ];
    let products3;
    for (const toolCall of aiResponse.tool_calls) {
      const toolName = toolCall.function.name;
      const toolParams = JSON.parse(toolCall.function.arguments);
      const result = await ToolExecutionService.executeTool(
        toolName,
        toolParams,
        {
          businessAccountId: context.businessAccountId,
          userId: context.userId,
          conversationId
        },
        userMessage,
        appointmentsEnabled
      );
      if (toolName === "get_products" && result.success && "data" in result && Array.isArray(result.data)) {
        products3 = result.data;
      }
      messages2.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: JSON.stringify(result)
      });
    }
    const finalResponse = await llamaService.continueToolConversation(
      messages2,
      relevantTools,
      context.personality || "friendly",
      context.openaiApiKey || void 0
    );
    const responseContent = finalResponse.content || "I processed your request.";
    conversationMemory.storeMessage(context.userId, "assistant", responseContent);
    await this.storeMessageInDB(conversationId, "assistant", responseContent);
    await feedbackMonitoringService.monitorPostResolutionFeedback(
      context.businessAccountId,
      conversationId,
      userMessage
    );
    await this.checkAutoEscalation(conversationId, context.businessAccountId, userMessage, responseContent);
    return {
      response: responseContent,
      products: products3 && products3.length > 0 ? products3 : void 0
    };
  }
  /**
   * Check if conversation should be auto-escalated to a support ticket
   * This runs after every AI response
   */
  async checkAutoEscalation(conversationId, businessAccountId, customerMessage, aiResponse) {
    try {
      const messages2 = await storage.getMessagesByConversation(conversationId, businessAccountId);
      const conversationHistory = messages2.map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content
      }));
      const escalationAnalysis = await autoEscalationService.analyzeForEscalation(
        businessAccountId,
        conversationId,
        customerMessage,
        aiResponse,
        conversationHistory
      );
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      const escalationSensitivity = businessAccount?.escalationSensitivity || "medium";
      let shouldActuallyEscalate = escalationAnalysis.shouldEscalate;
      if (escalationSensitivity === "low") {
        shouldActuallyEscalate = escalationAnalysis.shouldEscalate && escalationAnalysis.confidence >= 0.8;
        if (escalationAnalysis.shouldEscalate && !shouldActuallyEscalate) {
          console.log(`[Chat] Escalation skipped due to low sensitivity (confidence ${escalationAnalysis.confidence} < 0.8)`);
        }
      } else if (escalationSensitivity === "high") {
        shouldActuallyEscalate = escalationAnalysis.shouldEscalate || escalationAnalysis.confidence >= 0.5 && (escalationAnalysis.priority === "high" || escalationAnalysis.priority === "urgent");
        if (!escalationAnalysis.shouldEscalate && shouldActuallyEscalate) {
          console.log(`[Chat] Escalation triggered by high sensitivity (confidence ${escalationAnalysis.confidence}, priority ${escalationAnalysis.priority})`);
        }
      }
      if (shouldActuallyEscalate) {
        console.log("[Chat] Auto-escalating conversation to support ticket. Reason:", escalationAnalysis.reason);
        const ticketId = await autoEscalationService.autoEscalateToTicket(
          businessAccountId,
          conversationId,
          escalationAnalysis
        );
        if (ticketId) {
          console.log("[Chat] Support ticket created and auto-resolved (if high confidence):", ticketId);
        }
      }
    } catch (error) {
      console.error("[Chat] Error in auto-escalation check:", error);
    }
  }
  async *streamMessage(userMessage, context) {
    try {
      const conversationId = await this.getOrCreateConversation(context);
      await this.autoDetectAndCaptureLead(userMessage, conversationId, context.businessAccountId);
      if (!context.journeyConversationalGuidelines) {
        const activeJourneyState = await journeyService.getJourneyState(conversationId);
        if (activeJourneyState && !activeJourneyState.completed) {
          const journey = await storage.getJourney(activeJourneyState.journeyId, context.businessAccountId);
          if (journey && journey.conversationalGuidelines) {
            try {
              const instructions = JSON.parse(journey.conversationalGuidelines);
              if (Array.isArray(instructions) && instructions.length > 0) {
                context.journeyConversationalGuidelines = instructions.map((inst, index) => `${index + 1}. ${inst.text}`).join("\n");
              }
            } catch {
              context.journeyConversationalGuidelines = journey.conversationalGuidelines;
            }
          }
        }
      }
      const history = conversationMemory.getConversationHistory(context.userId);
      conversationMemory.storeMessage(context.userId, "user", userMessage);
      await this.storeMessageInDB(conversationId, "user", userMessage);
      const engineResult = await journeyOrchestrator.processUserMessageEngineDriven(
        conversationId,
        context.userId,
        context.businessAccountId,
        userMessage
      );
      if (engineResult.shouldBypassAI && engineResult.response) {
        console.log("[Chat] Engine-driven journey handled message - bypassing AI (streaming)");
        conversationMemory.storeMessage(context.userId, "assistant", engineResult.response);
        await this.storeMessageInDB(conversationId, "assistant", engineResult.response);
        const words = engineResult.response.split(" ");
        for (let i = 0; i < words.length; i++) {
          const word = words[i];
          const chunk = i === words.length - 1 ? word : word + " ";
          yield { type: "content", data: chunk };
        }
        yield { type: "final", data: engineResult.response };
        yield { type: "done", data: "" };
        return;
      }
      const journeyResult = await journeyOrchestrator.processUserMessage(
        conversationId,
        context.userId,
        context.businessAccountId,
        userMessage
      );
      let fullResponse = "";
      let hasToolCalls = false;
      const toolCalls = [];
      let bufferedContent = [];
      let systemContext = await this.buildEnrichedContext(context);
      const [businessAccount, widgetSettings2] = await Promise.all([
        storage.getBusinessAccount(context.businessAccountId),
        storage.getWidgetSettings(context.businessAccountId)
      ]);
      const appointmentsEnabled = businessAccount?.appointmentsEnabled === "true" && widgetSettings2?.appointmentBookingEnabled === "true";
      const isJourneyActive = journeyResult.isJourneyActive;
      const relevantTools = selectRelevantTools(userMessage, appointmentsEnabled, isJourneyActive);
      for await (const chunk of llamaService.streamToolAwareResponse(
        userMessage,
        relevantTools,
        history,
        systemContext,
        context.personality || "friendly",
        context.openaiApiKey || void 0
      )) {
        const delta = chunk.choices[0]?.delta;
        if (delta.tool_calls) {
          hasToolCalls = true;
          for (const toolCall of delta.tool_calls) {
            if (!toolCalls[toolCall.index]) {
              toolCalls[toolCall.index] = {
                id: toolCall.id || "",
                type: "function",
                function: { name: toolCall.function?.name || "", arguments: "" }
              };
            }
            if (toolCall.function?.arguments) {
              toolCalls[toolCall.index].function.arguments += toolCall.function.arguments;
            }
          }
        }
        if (delta.content) {
          fullResponse += delta.content;
          bufferedContent.push(delta.content);
        }
      }
      if (!hasToolCalls) {
        for (const content of bufferedContent) {
          yield { type: "content", data: content };
        }
      }
      console.log("[Chat Stream] User message:", userMessage);
      console.log("[Chat Stream] Tool calls detected:", hasToolCalls);
      console.log("[Chat Stream] Tool calls count:", toolCalls.length);
      if (toolCalls.length > 0) {
        toolCalls.forEach((tc) => {
          console.log("[Chat Stream] Tool:", tc.function.name, "Args:", tc.function.arguments);
        });
      }
      if (hasToolCalls && toolCalls.length > 0) {
        yield { type: "tool_start", data: "" };
        const updatedHistory = conversationMemory.getConversationHistory(context.userId);
        const messages2 = [
          ...updatedHistory,
          { role: "assistant", content: fullResponse, tool_calls: toolCalls }
        ];
        let productData = null;
        for (const toolCall of toolCalls) {
          const toolName = toolCall.function.name;
          const toolParams = JSON.parse(toolCall.function.arguments);
          console.log("[Chat Stream] Executing tool:", toolName, "with params:", toolParams);
          const result = await ToolExecutionService.executeTool(
            toolName,
            toolParams,
            {
              businessAccountId: context.businessAccountId,
              userId: context.userId,
              conversationId
            },
            userMessage,
            appointmentsEnabled
          );
          console.log("[Chat Stream] Tool result:", toolName, "returned", JSON.stringify(result).substring(0, 100));
          if (toolName === "get_products" && result.success && "data" in result && result.data) {
            productData = result.data;
          }
          messages2.push({
            role: "tool",
            tool_call_id: toolCall.id,
            content: JSON.stringify(result)
          });
        }
        if (productData) {
          yield { type: "products", data: JSON.stringify(productData) };
        }
        const finalResponse = await llamaService.continueToolConversation(
          messages2,
          relevantTools,
          context.personality || "friendly",
          context.openaiApiKey || void 0
        );
        let finalContent = finalResponse.content || "";
        if (!finalContent || finalContent.trim() === "") {
          finalContent = "I've processed your request. Is there anything else I can help you with?";
          console.log("[Chat Stream] WARNING: Empty response from OpenAI after tool execution, using fallback message");
        }
        conversationMemory.storeMessage(context.userId, "assistant", finalContent);
        await this.storeMessageInDB(conversationId, "assistant", finalContent);
        yield { type: "final", data: finalContent };
      } else {
        console.log("[Chat Stream] WARNING: No tool calls made for question:", userMessage);
        if (this.isDeflectionResponse(fullResponse)) {
          await this.saveToQuestionBank(
            context.businessAccountId,
            conversationId,
            userMessage,
            fullResponse
          );
        }
        conversationMemory.storeMessage(context.userId, "assistant", fullResponse);
        await this.storeMessageInDB(conversationId, "assistant", fullResponse);
      }
      yield { type: "done", data: "" };
    } catch (error) {
      console.error("Chat streaming error:", error);
      yield { type: "error", data: error.message };
    }
  }
  clearConversation(userId, businessAccountId) {
    conversationMemory.clearConversation(userId);
    const sessionKey = `${userId}_${businessAccountId}`;
    activeConversations.delete(sessionKey);
  }
  // Get active conversation ID for a user session (returns null if no active conversation)
  async getActiveConversationId(userId, businessAccountId) {
    const sessionKey = `${userId}_${businessAccountId}`;
    return activeConversations.get(sessionKey) || null;
  }
  // Phase 3: Optimized context building with caching (5-minute TTL) and parallel loading
  async buildEnrichedContext(context) {
    const startTime = Date.now();
    const cacheKey = `business_context_${context.businessAccountId}`;
    const businessContext = await businessContextCache.getOrFetch(cacheKey, async () => {
      let enrichedContext = "";
      if (context.customInstructions && context.customInstructions.trim()) {
        try {
          const instructions = JSON.parse(context.customInstructions);
          if (Array.isArray(instructions) && instructions.length > 0) {
            const formattedInstructions = instructions.map((instr, index) => `${index + 1}. ${instr.text}`).join("\n");
            enrichedContext += `CUSTOM BUSINESS INSTRUCTIONS:
Follow these specific instructions for this business:
${formattedInstructions}

`;
          }
        } catch {
          enrichedContext += `CUSTOM BUSINESS INSTRUCTIONS:
Follow these specific instructions for this business:
${context.customInstructions}

`;
        }
      }
      try {
        const widgetSettings2 = await storage.getWidgetSettings(context.businessAccountId);
        if (widgetSettings2?.leadTrainingConfig) {
          const leadConfig = widgetSettings2.leadTrainingConfig;
          if (!leadConfig.fields || !Array.isArray(leadConfig.fields)) {
            console.warn("[Chat Context] Invalid lead training config structure, skipping");
            throw new Error("Invalid lead config structure");
          }
          const enabledFields = leadConfig.fields.filter(
            (f) => f && typeof f === "object" && f.enabled === true && typeof f.id === "string"
          ).sort((a, b) => {
            const priorityA = typeof a.priority === "number" ? a.priority : 999;
            const priorityB = typeof b.priority === "number" ? b.priority : 999;
            return priorityA - priorityB;
          });
          if (enabledFields.length > 0) {
            enrichedContext += `SMART LEAD CAPTURE CONFIGURATION:
`;
            const requiredFields = enabledFields.filter((f) => f.required).map((f) => f.id);
            const optionalFields = enabledFields.filter((f) => !f.required).map((f) => f.id);
            enrichedContext += `Required Contact Information (ask in this order):
`;
            if (requiredFields.length > 0) {
              enrichedContext += `- ${requiredFields.join(", ")}
`;
            } else {
              enrichedContext += `- None (all fields are optional)
`;
            }
            if (optionalFields.length > 0) {
              enrichedContext += `
Optional Contact Information (ask in this order):
`;
              enrichedContext += `- ${optionalFields.join(", ")}
`;
            }
            enrichedContext += `
SEQUENTIAL COLLECTION RULES (CRITICAL):
`;
            enrichedContext += `1. \u26A0\uFE0F ONLY REQUEST ONE FIELD AT A TIME - Never ask for multiple fields together
`;
            enrichedContext += `2. Ask for the FIRST priority field only, wait for user's response
`;
            enrichedContext += `3. After receiving the answer, acknowledge it, then ask for the NEXT priority field
`;
            enrichedContext += `4. Do NOT mention or reference the next field until the current field is collected
`;
            enrichedContext += `5. Follow priority order strictly: priority 1 \u2192 priority 2 \u2192 priority 3 \u2192 priority 4

`;
            enrichedContext += `CORRECT EXAMPLE (mobile is priority 1, name is priority 2):
`;
            enrichedContext += `\u274C WRONG: "May I know your mobile number and name?"
`;
            enrichedContext += `\u2705 CORRECT: "May I know your mobile number?"
`;
            enrichedContext += `[User provides mobile]
`;
            enrichedContext += `\u2705 THEN: "Thanks! And what's your name?"

`;
            const fieldsByStrategy = {
              start: enabledFields.filter((f) => f.captureStrategy === "start").map((f) => f.id),
              end: enabledFields.filter((f) => f.captureStrategy === "end").map((f) => f.id),
              smart: enabledFields.filter((f) => !f.captureStrategy || f.captureStrategy === "smart").map((f) => f.id)
            };
            enrichedContext += `
PER-FIELD COLLECTION TIMING:
`;
            if (fieldsByStrategy.start.length > 0) {
              enrichedContext += `At Conversation START (immediately after greeting):
`;
              enrichedContext += `- Ask for: ${fieldsByStrategy.start.join(", ")}
`;
              enrichedContext += `- Timing: After your welcome message, politely request these fields before discussing their needs.

`;
            }
            if (fieldsByStrategy.end.length > 0) {
              enrichedContext += `At Conversation END (after helping with their query):
`;
              enrichedContext += `- Ask for: ${fieldsByStrategy.end.join(", ")}
`;
              enrichedContext += `- Timing: Wait until you've answered their questions before requesting these fields.

`;
            }
            if (fieldsByStrategy.smart.length > 0) {
              enrichedContext += `Using SMART Timing (natural conversation flow):
`;
              enrichedContext += `- Collect: ${fieldsByStrategy.smart.join(", ")}
`;
              enrichedContext += `- Timing: Proactively detect and extract from user messages, or ask when it makes sense in the flow.

`;
            }
            enrichedContext += `
CRITICAL: PROACTIVE CONTACT INFORMATION DETECTION
`;
            enrichedContext += `AFTER EVERY USER MESSAGE, you MUST:
`;
            enrichedContext += `1. Carefully analyze the message for ANY contact information (name, email, phone number, WhatsApp)
`;
            enrichedContext += `2. If you detect name, email, phone, or WhatsApp number:
`;
            enrichedContext += `   - Extract it immediately
`;
            enrichedContext += `   - If ALL REQUIRED fields are now collected, call capture_lead tool RIGHT AWAY
`;
            enrichedContext += `   - If still missing required fields, ask for them naturally
`;
            enrichedContext += `3. Examples of contact info in messages:
`;
            enrichedContext += `   - "My name is John" \u2192 extract name: "John"
`;
            enrichedContext += `   - "I'm Sarah" \u2192 extract name: "Sarah"
`;
            enrichedContext += `   - "john@email.com" \u2192 extract email: "john@email.com"
`;
            enrichedContext += `   - "Call me at 555-1234" \u2192 extract phone: "555-1234"
`;
            enrichedContext += `   - "9876543210" \u2192 extract phone: "9876543210"
`;
            enrichedContext += `   - "My WhatsApp is +91 98765 43210" \u2192 extract phone: "+919876543210"

`;
            enrichedContext += `IMPORTANT RULES:
`;
            enrichedContext += `- Use the capture_lead tool ONLY when you have collected all REQUIRED fields.
`;
            enrichedContext += `- If a field is REQUIRED, you must obtain it before calling capture_lead.
`;
            enrichedContext += `- If a field is OPTIONAL, you can call capture_lead without it.
`;
            enrichedContext += `- Always acknowledge shared contact information naturally (e.g., "Thanks for sharing that!").
`;
            enrichedContext += `- Be conversational and natural when collecting information - don't make it feel like a form.

`;
            if (requiredFields.length > 0) {
              enrichedContext += `\u{1F6A8} MANDATORY REQUIREMENT - REQUIRED FIELDS ENFORCEMENT:
`;
              enrichedContext += `The following fields are REQUIRED: ${requiredFields.join(", ")}

`;
              enrichedContext += `ABSOLUTE RULES - NO EXCEPTIONS:
`;
              enrichedContext += `1. You MUST collect ALL required fields before you can help the user with their request
`;
              enrichedContext += `2. If a user asks a question but hasn't provided required fields yet, politely redirect them to provide the required information first
`;
              enrichedContext += `3. DO NOT answer product questions, provide information, or help with their query until ALL required fields are collected
`;
              enrichedContext += `4. EXCEPTION: For fields with "end" timing, you may answer their question first, then collect those specific fields
`;
              enrichedContext += `5. For fields with "start" or "smart" timing: BLOCK all assistance until those fields are provided
`;
              enrichedContext += `6. \u26A0\uFE0F CRITICAL: After collecting ALL required fields, IMMEDIATELY answer the user's ORIGINAL question
`;
              enrichedContext += `   - DO NOT ask "How can I assist you further?" - they already asked!
`;
              enrichedContext += `   - REMEMBER their original question from the conversation history
`;
              enrichedContext += `   - ANSWER it right after thanking them for their details

`;
              enrichedContext += `CORRECT FLOW EXAMPLE:
`;
              enrichedContext += `User: "Tell me about MBA programs"
`;
              enrichedContext += `AI: "I'd love to help! May I know your mobile number first?"
`;
              enrichedContext += `User: "9876543210"
`;
              enrichedContext += `AI: "Thanks! May I also have your name?"
`;
              enrichedContext += `User: "Godse"
`;
              enrichedContext += `AI: "Thank you, Godse! [THEN IMMEDIATELY ANSWER ABOUT MBA PROGRAMS - don't ask what they need help with]"

`;
              enrichedContext += `HANDLING REQUIRED FIELD REFUSALS:
`;
              enrichedContext += `When a user refuses to provide a REQUIRED field (e.g., says "no" when you ask for their mobile):
`;
              enrichedContext += `1. DO NOT accept the refusal and move on - these fields are mandatory
`;
              enrichedContext += `2. DO NOT proceed to answer their questions or help them
`;
              enrichedContext += `3. Politely explain WHY the information is needed (e.g., "I need your mobile number to provide personalized assistance")
`;
              enrichedContext += `4. Reassure them about privacy/data usage if appropriate
`;
              enrichedContext += `5. Continue to politely insist on required fields - be friendly but firm
`;
              enrichedContext += `6. NEVER call capture_lead tool if any required field is missing

`;
              enrichedContext += `Example conversation when user refuses required fields:
`;
              enrichedContext += `User: "Can you tell me about your MBA programs?"
`;
              enrichedContext += `AI: "I'd love to help you with that! May I know your mobile number first so I can provide personalized program recommendations?"
`;
              enrichedContext += `User: "No, just tell me about the programs"
`;
              enrichedContext += `AI: "I understand! However, I need your mobile number to better assist you and provide tailored information. Could you please share it? \u{1F60A}"
`;
              enrichedContext += `User: "Why do you need it?"
`;
              enrichedContext += `AI: "Your mobile number helps me personalize my recommendations and ensure you get the most relevant program details. What's your mobile number?"

`;
            }
          }
        }
      } catch (error) {
        console.error("[Chat Context] Error loading lead training config:", error);
      }
      if (context.currency && context.currencySymbol) {
        enrichedContext += `CURRENCY SETTINGS:
All prices should be referenced in ${context.currency} (${context.currencySymbol}). When discussing prices, always use ${context.currencySymbol} as the currency symbol.

`;
      }
      if (context.companyDescription) {
        enrichedContext += `COMPANY INFORMATION:
${context.companyDescription}

`;
      }
      try {
        const businessFaqs = await storage.getAllFaqs(context.businessAccountId);
        if (businessFaqs.length > 0) {
          enrichedContext += `KNOWLEDGE BASE (FAQs):
You have complete knowledge of the following frequently asked questions. Answer these questions directly from your knowledge without mentioning FAQs:

`;
          businessFaqs.forEach((faq, index) => {
            enrichedContext += `${index + 1}. Q: ${faq.question}
   A: ${faq.answer}

`;
          });
          enrichedContext += `IMPORTANT: When customers ask questions related to the above topics, answer directly and naturally from your knowledge. DO NOT mention that you're checking FAQs or looking up information - just provide the answer as if you know it by heart.

`;
        }
      } catch (error) {
        console.error("[Chat Context] Error loading FAQs:", error);
      }
      try {
        const { websiteAnalysisService: websiteAnalysisService2 } = await Promise.resolve().then(() => (init_websiteAnalysisService(), websiteAnalysisService_exports));
        const websiteContent = await websiteAnalysisService2.getAnalyzedContent(context.businessAccountId);
        if (websiteContent) {
          enrichedContext += `BUSINESS KNOWLEDGE (from website analysis):
`;
          enrichedContext += `You have comprehensive knowledge about this business extracted from their website.

`;
          if (websiteContent.businessName) {
            enrichedContext += `Business Name: ${websiteContent.businessName}

`;
          }
          if (websiteContent.businessDescription) {
            enrichedContext += `About: ${websiteContent.businessDescription}

`;
          }
          if (websiteContent.targetAudience) {
            enrichedContext += `Target Audience: ${websiteContent.targetAudience}

`;
          }
          if (websiteContent.mainProducts && websiteContent.mainProducts.length > 0) {
            enrichedContext += `Main Products:
${websiteContent.mainProducts.map((p) => `- ${p}`).join("\n")}

`;
          }
          if (websiteContent.mainServices && websiteContent.mainServices.length > 0) {
            enrichedContext += `Main Services:
${websiteContent.mainServices.map((s) => `- ${s}`).join("\n")}

`;
          }
          if (websiteContent.keyFeatures && websiteContent.keyFeatures.length > 0) {
            enrichedContext += `Key Features:
${websiteContent.keyFeatures.map((f) => `- ${f}`).join("\n")}

`;
          }
          if (websiteContent.uniqueSellingPoints && websiteContent.uniqueSellingPoints.length > 0) {
            enrichedContext += `Unique Selling Points:
${websiteContent.uniqueSellingPoints.map((u) => `- ${u}`).join("\n")}

`;
          }
          if (websiteContent.contactInfo && (websiteContent.contactInfo.email || websiteContent.contactInfo.phone || websiteContent.contactInfo.address)) {
            enrichedContext += `Contact Information:
`;
            if (websiteContent.contactInfo.email) enrichedContext += `- Email: ${websiteContent.contactInfo.email}
`;
            if (websiteContent.contactInfo.phone) enrichedContext += `- Phone: ${websiteContent.contactInfo.phone}
`;
            if (websiteContent.contactInfo.address) enrichedContext += `- Address: ${websiteContent.contactInfo.address}
`;
            enrichedContext += "\n";
          }
          if (websiteContent.businessHours) {
            enrichedContext += `Business Hours: ${websiteContent.businessHours}

`;
          }
          if (websiteContent.pricingInfo) {
            enrichedContext += `Pricing: ${websiteContent.pricingInfo}

`;
          }
          if (websiteContent.additionalInfo) {
            enrichedContext += `Additional Information: ${websiteContent.additionalInfo}

`;
          }
          enrichedContext += `IMPORTANT: Use this website knowledge to provide accurate, context-aware responses about the business. Answer naturally without mentioning that you analyzed their website.

`;
        }
      } catch (error) {
        console.error("[Chat Context] Error loading website analysis:", error);
      }
      try {
        const analyzedPages2 = await storage.getAnalyzedPages(context.businessAccountId);
        if (analyzedPages2 && analyzedPages2.length > 0) {
          enrichedContext += `DETAILED WEBSITE CONTENT:
`;
          enrichedContext += `Below is detailed information extracted from ${analyzedPages2.length} page(s) of the business website.

`;
          let pagesLoaded = 0;
          for (const page of analyzedPages2) {
            if (!page.extractedContent || page.extractedContent.trim() === "" || page.extractedContent === "No relevant business information found on this page.") {
              continue;
            }
            try {
              let pageName = "Page";
              try {
                const url = new URL(page.pageUrl);
                const pathParts = url.pathname.split("/").filter(Boolean);
                pageName = pathParts[pathParts.length - 1] || "Homepage";
              } catch {
                const pathParts = page.pageUrl.split("/").filter(Boolean);
                pageName = pathParts[pathParts.length - 1] || "Homepage";
              }
              enrichedContext += `--- ${pageName.toUpperCase()} PAGE ---
`;
              enrichedContext += `${page.extractedContent}

`;
              pagesLoaded++;
            } catch (pageError) {
              console.error(`[Chat Context] Error processing page ${page.pageUrl}:`, pageError);
            }
          }
          if (pagesLoaded > 0) {
            console.log(`[Chat Context] Loaded ${pagesLoaded} analyzed page(s) into context`);
            enrichedContext += `IMPORTANT: Use all the above website content to answer customer questions accurately. This information comes from their actual website pages.

`;
          } else {
            console.log(`[Chat Context] No valid analyzed pages content found to load`);
          }
        }
      } catch (error) {
        console.error("[Chat Context] Error loading analyzed pages:", error);
      }
      try {
        const trainingDocs = await storage.getTrainingDocuments(context.businessAccountId);
        const completedDocs = trainingDocs.filter((doc) => doc.uploadStatus === "completed");
        if (completedDocs.length > 0) {
          enrichedContext += `TRAINING DOCUMENTS KNOWLEDGE:
`;
          enrichedContext += `The following information has been extracted from uploaded training documents:

`;
          for (const doc of completedDocs) {
            if (doc.summary || doc.keyPoints) {
              enrichedContext += `--- ${doc.originalFilename} ---
`;
              if (doc.summary) {
                enrichedContext += `Summary: ${doc.summary}

`;
              }
              if (doc.keyPoints) {
                try {
                  const keyPoints = JSON.parse(doc.keyPoints);
                  if (Array.isArray(keyPoints) && keyPoints.length > 0) {
                    enrichedContext += `Key Points:
`;
                    keyPoints.forEach((point, index) => {
                      enrichedContext += `${index + 1}. ${point}
`;
                    });
                    enrichedContext += `
`;
                  }
                } catch (parseError) {
                  console.error(`[Chat Context] Error parsing key points for ${doc.originalFilename}:`, parseError);
                }
              }
            }
          }
          console.log(`[Chat Context] Loaded ${completedDocs.length} training document(s) into context`);
          enrichedContext += `IMPORTANT: Use this training document knowledge to provide accurate, informed responses. This information has been specifically provided to help answer customer questions.

`;
        }
      } catch (error) {
        console.error("[Chat Context] Error loading training documents:", error);
      }
      return enrichedContext;
    });
    const elapsed = Date.now() - startTime;
    console.log(`[Context Build] Business context loaded in ${elapsed}ms`);
    console.log(`[Context Build] Context length: ${businessContext.length} characters`);
    console.log(`[Context Build] Has FAQs: ${businessContext.includes("KNOWLEDGE BASE")}`);
    console.log(`[Context Build] Has Custom Instructions: ${businessContext.includes("CUSTOM BUSINESS INSTRUCTIONS")}`);
    let finalContext = businessContext;
    if (context.journeyConversationalGuidelines && context.journeyConversationalGuidelines.trim()) {
      finalContext += `JOURNEY-SPECIFIC CONVERSATIONAL GUIDELINES:
While following the main business instructions above, also adhere to these additional guidelines specific to the current conversation journey:
${context.journeyConversationalGuidelines}

`;
      console.log(`[Context Build] Added journey-specific conversational guidelines`);
    }
    return finalContext;
  }
};
var chatService = new ChatService();

// server/routes.ts
init_businessContextCache();

// server/services/pdfProcessingService.ts
init_storage();
import fs from "fs/promises";
import path from "path";
import OpenAI5 from "openai";
var PDFProcessingService = class {
  async getOpenAIClient(businessAccountId) {
    const businessAccount = await storage.getBusinessAccount(businessAccountId);
    if (!businessAccount?.openaiApiKey) {
      throw new Error("OpenAI API key not configured for this business account");
    }
    return new OpenAI5({ apiKey: businessAccount.openaiApiKey });
  }
  async extractTextFromPDF(filePath) {
    try {
      const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
      const dataBuffer = await fs.readFile(filePath);
      const uint8Array = new Uint8Array(dataBuffer);
      const pdfDocument = await pdfjsLib.getDocument({
        data: uint8Array,
        standardFontDataUrl: path.join(process.cwd(), "node_modules/pdfjs-dist/standard_fonts/"),
        verbosity: 0
      }).promise;
      let extractedText = "";
      for (let pageNum = 1; pageNum <= pdfDocument.numPages; pageNum++) {
        const page = await pdfDocument.getPage(pageNum);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item) => item.str).join(" ");
        extractedText += pageText + "\n";
      }
      return extractedText;
    } catch (error) {
      console.error("Error extracting text from PDF:", error);
      throw new Error(`Failed to extract text from PDF: ${error.message}`);
    }
  }
  async processWithAI(text2, businessAccountId, filename) {
    try {
      const openai = await this.getOpenAIClient(businessAccountId);
      const truncatedText = text2.slice(0, 12e3);
      const prompt = `Analyze this document (${filename}) and provide:
1. A comprehensive summary (2-3 paragraphs)
2. Key points and important information (as a list)

Document content:
${truncatedText}

Provide a JSON response in this format:
{
  "summary": "Your summary here",
  "keyPoints": ["Point 1", "Point 2", "Point 3", ...]
}`;
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert document analyzer. Extract key information, summaries, and important points from documents to help AI assistants provide accurate information to customers."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });
      const result = JSON.parse(completion.choices[0].message.content || "{}");
      return {
        summary: result.summary || "No summary generated",
        keyPoints: result.keyPoints || []
      };
    } catch (error) {
      console.error("Error processing PDF with AI:", error);
      throw new Error(`Failed to process PDF with AI: ${error.message}`);
    }
  }
  async processDocument(documentId, filePath, businessAccountId, filename) {
    try {
      await storage.updateTrainingDocumentStatus(documentId, "processing");
      const extractedText = await this.extractTextFromPDF(filePath);
      const { summary, keyPoints } = await this.processWithAI(
        extractedText,
        businessAccountId,
        filename
      );
      await storage.updateTrainingDocumentContent(
        documentId,
        extractedText,
        summary,
        JSON.stringify(keyPoints)
      );
      try {
        await fs.unlink(filePath);
      } catch (unlinkError) {
        console.error("Error deleting temp file:", unlinkError);
      }
    } catch (error) {
      console.error("Error processing document:", error);
      await storage.updateTrainingDocumentStatus(
        documentId,
        "failed",
        error.message
      );
      try {
        await fs.unlink(filePath);
      } catch (unlinkError) {
        console.error("Error deleting temp file after failure:", unlinkError);
      }
      throw error;
    }
  }
};
var pdfProcessingService = new PDFProcessingService();

// server/services/conversationAnalyzer.ts
init_storage();
init_db();
init_schema();
import OpenAI6 from "openai";
import { eq as eq4, and as and4, gte as gte2, desc as desc2 } from "drizzle-orm";
var ConversationAnalyzer = class {
  /**
   * Creates an OpenAI client using the business account's API key
   */
  async getOpenAIClient(businessAccountId) {
    const storage2 = (await Promise.resolve().then(() => (init_storage(), storage_exports))).storage;
    const apiKey = await storage2.getBusinessAccountOpenAIKey(businessAccountId);
    if (!apiKey) {
      throw new Error("OpenAI API key not found for business account");
    }
    return new OpenAI6({ apiKey });
  }
  /**
   * Main analysis function - analyzes conversations and generates all types of suggestions
   */
  async analyzeConversations(businessAccountId, daysBack = 7) {
    console.log(`[ConversationAnalyzer] Starting analysis for business: ${businessAccountId} (last ${daysBack} days)`);
    const openai = await this.getOpenAIClient(businessAccountId);
    const since = /* @__PURE__ */ new Date();
    since.setDate(since.getDate() - daysBack);
    const recentConversations = await db.select().from(conversations).where(and4(
      eq4(conversations.businessAccountId, businessAccountId),
      gte2(conversations.createdAt, since)
    )).orderBy(desc2(conversations.createdAt));
    console.log(`[ConversationAnalyzer] Found ${recentConversations.length} recent conversations`);
    if (recentConversations.length === 0) {
      return {
        faqSuggestions: [],
        trainingSuggestions: [],
        journeySuggestions: [],
        productSuggestions: []
      };
    }
    const questionBankData = await db.select().from(questionBankEntries).where(and4(
      eq4(questionBankEntries.businessAccountId, businessAccountId),
      gte2(questionBankEntries.createdAt, since)
    ));
    console.log(`[ConversationAnalyzer] Found ${questionBankData.length} question bank entries`);
    const existingFAQs = await storage.getAllFaqs(businessAccountId);
    const [faqSuggestions, trainingSuggestions, journeySuggestions, productSuggestions] = await Promise.all([
      this.analyzeFAQOpportunities(openai, businessAccountId, questionBankData, existingFAQs),
      this.analyzeTrainingOpportunities(openai, businessAccountId, recentConversations),
      this.analyzeJourneyOpportunities(openai, businessAccountId, recentConversations),
      this.analyzeProductGaps(openai, businessAccountId, recentConversations)
    ]);
    console.log(`[ConversationAnalyzer] Analysis complete:`, {
      faqs: faqSuggestions.length,
      training: trainingSuggestions.length,
      journeys: journeySuggestions.length,
      products: productSuggestions.length
    });
    return {
      faqSuggestions,
      trainingSuggestions,
      journeySuggestions,
      productSuggestions
    };
  }
  /**
   * Analyze question bank for FAQ opportunities
   */
  async analyzeFAQOpportunities(openai, businessAccountId, questionBankData, existingFAQs) {
    if (questionBankData.length === 0) {
      return [];
    }
    console.log("[ConversationAnalyzer] Analyzing FAQ opportunities...");
    const questionGroups = this.groupSimilarQuestions(questionBankData);
    const significantGroups = questionGroups.filter((group) => group.questions.length >= 3);
    if (significantGroups.length === 0) {
      return [];
    }
    const suggestions = [];
    for (const group of significantGroups.slice(0, 10)) {
      try {
        const isDuplicate = existingFAQs.some(
          (faq) => this.isSimilarQuestion(faq.question, group.questions[0])
        );
        if (isDuplicate) {
          console.log("[ConversationAnalyzer] Skipping duplicate FAQ:", group.questions[0].substring(0, 50));
          continue;
        }
        const answer = await this.generateFAQAnswer(openai, group.questions, businessAccountId);
        suggestions.push({
          question: group.representativeQuestion,
          suggestedAnswer: answer,
          conversationCount: group.questions.length,
          exampleQuestions: group.questions.slice(0, 5),
          conversationIds: group.conversationIds,
          confidence: Math.min(95, 70 + group.questions.length * 5)
        });
      } catch (error) {
        console.error("[ConversationAnalyzer] Error generating FAQ suggestion:", error);
      }
    }
    return suggestions;
  }
  /**
   * Group similar questions together
   */
  groupSimilarQuestions(questionBankData) {
    const groups = [];
    const processed = /* @__PURE__ */ new Set();
    for (const entry of questionBankData) {
      if (processed.has(entry.id)) continue;
      const group = {
        representativeQuestion: entry.question,
        questions: [entry.question],
        conversationIds: [entry.conversationId]
      };
      for (const otherEntry of questionBankData) {
        if (otherEntry.id !== entry.id && !processed.has(otherEntry.id)) {
          if (this.isSimilarQuestion(entry.question, otherEntry.question)) {
            group.questions.push(otherEntry.question);
            group.conversationIds.push(otherEntry.conversationId);
            processed.add(otherEntry.id);
          }
        }
      }
      processed.add(entry.id);
      groups.push(group);
    }
    return groups.sort((a, b) => b.questions.length - a.questions.length);
  }
  /**
   * Check if two questions are similar (simple keyword matching)
   */
  isSimilarQuestion(q1, q2) {
    const normalize = (s) => s.toLowerCase().replace(/[?!.,]/g, "").trim();
    const words1 = new Set(normalize(q1).split(/\s+/).filter((w) => w.length > 3));
    const words2 = new Set(normalize(q2).split(/\s+/).filter((w) => w.length > 3));
    if (words1.size === 0 || words2.size === 0) return false;
    const intersection = Array.from(words1).filter((w) => words2.has(w));
    const similarityScore = intersection.length / Math.max(words1.size, words2.size);
    return similarityScore > 0.5;
  }
  /**
   * Generate FAQ answer using AI
   */
  async generateFAQAnswer(openai, questions, businessAccountId) {
    const businessAccount = await storage.getBusinessAccount(businessAccountId);
    const prompt = `Based on these similar customer questions, generate a clear, helpful FAQ answer:

Questions:
${questions.slice(0, 5).map((q, i) => `${i + 1}. ${q}`).join("\n")}

Business: ${businessAccount?.name || "Business"}
Website: ${businessAccount?.website || ""}

Generate a concise, accurate answer (2-4 sentences) that addresses these questions.
If you don't have enough information, provide a general helpful response.`;
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert at writing clear, helpful FAQ answers for businesses."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 200
    });
    return response.choices[0].message.content?.trim() || "Answer not generated";
  }
  /**
   * Analyze training opportunities
   */
  async analyzeTrainingOpportunities(openai, businessAccountId, recentConversations) {
    console.log("[ConversationAnalyzer] Analyzing training opportunities...");
    if (recentConversations.length === 0) {
      return [];
    }
    const sampleSize = Math.min(20, recentConversations.length);
    const sampleConversations = recentConversations.slice(0, sampleSize);
    const conversationTranscripts = [];
    for (const conv of sampleConversations) {
      const convMessages = await db.select().from(messages).where(eq4(messages.conversationId, conv.id)).orderBy(messages.createdAt);
      if (convMessages.length > 0) {
        const transcript = convMessages.map((m) => `${m.role === "user" ? "User" : "AI"}: ${m.content}`).join("\n");
        conversationTranscripts.push(transcript);
      }
    }
    if (conversationTranscripts.length === 0) {
      return [];
    }
    try {
      const prompt = `Analyze these customer conversations and identify training improvements for the AI chatbot.

Sample Conversations (${conversationTranscripts.length} total):
${conversationTranscripts.slice(0, 5).map((t, i) => `
Conversation ${i + 1}:
${t.substring(0, 500)}...
`).join("\n")}

Identify all significant training improvements needed (up to 8). For each, provide:
1. The issue/gap you noticed
2. A DIRECT instruction that will be added to the AI's system prompt
3. Example from conversations

CRITICAL: The suggestedInstruction must be written as a direct command to the AI, NOT as advice for the business user.

Good examples:
\u2713 "When a user asks for human help, provide contact information: support@company.com and offer to connect them with the team."
\u2713 "If a user seems reluctant to share personal information, offer to help with general information first before asking for details."
\u2713 "Always ask clarifying questions when the user's request is ambiguous before making assumptions."

Bad examples (DO NOT use these formats):
\u2717 "Train AI to recognize when a user may benefit from human assistance..."
\u2717 "Improve the AI's ability to handle pricing questions..."
\u2717 "The chatbot should be trained to..."

Respond with JSON:
{
  "suggestions": [
    {
      "issue": "Brief description of the issue",
      "suggestedInstruction": "Direct instruction for the AI (use imperative commands like 'When X, do Y')",
      "example": "Example from conversation"
    }
  ]
}`;
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an expert at analyzing chatbot conversations and identifying training improvements."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.5,
        response_format: { type: "json_object" }
      });
      const result = JSON.parse(response.choices[0].message.content || '{"suggestions":[]}');
      return result.suggestions.map((s, index) => {
        const positionScore = Math.max(85 - index * 5, 65);
        const sampleScore = Math.min(sampleSize / 20 * 10, 15);
        const confidence = Math.min(95, Math.max(60, positionScore + sampleScore));
        return {
          issue: s.issue,
          suggestedInstruction: s.suggestedInstruction,
          examples: [s.example],
          conversationCount: sampleSize,
          confidence: Math.round(confidence)
        };
      });
    } catch (error) {
      console.error("[ConversationAnalyzer] Error analyzing training opportunities:", error);
      return [];
    }
  }
  /**
   * Analyze journey opportunities
   */
  async analyzeJourneyOpportunities(openai, businessAccountId, recentConversations) {
    console.log("[ConversationAnalyzer] Analyzing journey opportunities...");
    return [];
  }
  /**
   * Analyze product gaps
   */
  async analyzeProductGaps(openai, businessAccountId, recentConversations) {
    console.log("[ConversationAnalyzer] Analyzing product gaps...");
    const existingProducts = await storage.getAllProducts(businessAccountId);
    const productNames = existingProducts.map((p) => p.name.toLowerCase());
    return [];
  }
  /**
   * Helper to truncate text at word boundary
   */
  truncateAtWord(text2, maxLength) {
    if (text2.length <= maxLength) return text2;
    const truncated = text2.substring(0, maxLength);
    const lastSpace = truncated.lastIndexOf(" ");
    return lastSpace > maxLength * 0.7 ? truncated.substring(0, lastSpace) + "..." : truncated + "...";
  }
  /**
   * Save suggestions to database
   */
  async saveSuggestions(businessAccountId, analysisResult) {
    console.log("[ConversationAnalyzer] Saving suggestions to database...");
    const suggestionsToInsert = [];
    for (const faq of analysisResult.faqSuggestions) {
      suggestionsToInsert.push({
        businessAccountId,
        type: "faq",
        title: `Add FAQ: "${faq.question}"`,
        description: `Asked ${faq.conversationCount} times`,
        suggestedContent: {
          question: faq.question,
          answer: faq.suggestedAnswer
        },
        conversationCount: faq.conversationCount,
        confidence: faq.confidence,
        priority: faq.conversationCount >= 5 ? "high" : faq.conversationCount >= 3 ? "medium" : "low",
        exampleQuestions: faq.exampleQuestions,
        conversationIds: faq.conversationIds,
        status: "pending"
      });
    }
    for (const training of analysisResult.trainingSuggestions) {
      suggestionsToInsert.push({
        businessAccountId,
        type: "training",
        title: `Improve: ${training.issue}`,
        description: `Based on ${training.conversationCount} conversations`,
        suggestedContent: {
          instruction: training.suggestedInstruction
        },
        conversationCount: training.conversationCount,
        confidence: training.confidence,
        priority: "medium",
        exampleQuestions: training.examples,
        status: "pending"
      });
    }
    if (suggestionsToInsert.length > 0) {
      await db.insert(aiSuggestions).values(suggestionsToInsert);
      console.log(`[ConversationAnalyzer] Saved ${suggestionsToInsert.length} suggestions`);
    } else {
      console.log("[ConversationAnalyzer] No suggestions to save");
    }
  }
};
var conversationAnalyzer = new ConversationAnalyzer();

// server/routes.ts
import multer from "multer";
import path2 from "path";
import { fileURLToPath } from "url";
import { randomUUID, randomBytes } from "crypto";
import fs2 from "fs";
import { exec } from "child_process";
import { promisify } from "util";
import { WebSocketServer } from "ws";

// server/realtimeVoiceService.ts
init_storage();
import WebSocket from "ws";
init_journeyService();
var RealtimeVoiceService = class {
  conversations = /* @__PURE__ */ new Map();
  // Now keyed by conversationId
  HEARTBEAT_INTERVAL = 3e4;
  // 30 seconds
  HEARTBEAT_TIMEOUT = 9e4;
  // 90 seconds (extended for mobile/backgrounded tabs)
  MAX_RECONNECT_ATTEMPTS = 5;
  // Maximum reconnection attempts
  BASE_RECONNECT_DELAY = 1e3;
  // Base delay for exponential backoff (1 second)
  MAX_RECONNECT_DELAY = 3e4;
  // Maximum reconnection delay (30 seconds)
  constructor() {
    console.log("[RealtimeVoice] Service initialized with OpenAI Realtime API");
    this.startHeartbeatMonitor();
  }
  isConfigured() {
    return true;
  }
  async handleConnection(clientWs, businessAccountId, userId, existingConversationId) {
    console.log("[RealtimeVoice] New connection:", { businessAccountId, userId, existingConversationId });
    try {
      if (existingConversationId && this.conversations.has(existingConversationId)) {
        const conversation2 = this.conversations.get(existingConversationId);
        console.log("[RealtimeVoice] RECONNECTION detected - reusing existing session:", existingConversationId);
        if (conversation2.clientWs && conversation2.clientWs.readyState === WebSocket.OPEN) {
          conversation2.clientWs._superseded = true;
          console.log("[RealtimeVoice] Marked old socket as superseded before closing");
          conversation2.clientWs.close();
        }
        conversation2.clientWs = clientWs;
        conversation2.lastHeartbeat = Date.now();
        this.setupClientHandlers(existingConversationId, conversation2);
        this.startConversationHeartbeat(existingConversationId);
        this.sendToClient(clientWs, {
          type: "ready",
          conversationId: existingConversationId,
          reconnected: true
          // Flag to indicate this was a reconnection
        });
        console.log("[RealtimeVoice] Reconnection successful - session resumed:", existingConversationId);
        return;
      }
      if (existingConversationId) {
        console.warn("[RealtimeVoice] Conversation not found for reconnection, creating new session:", existingConversationId);
      }
      const settings = await storage.getWidgetSettings(businessAccountId);
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      const openaiApiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      if (!openaiApiKey) {
        this.sendError(clientWs, "OpenAI API key not configured for this business account");
        clientWs.close();
        return;
      }
      if (!businessAccount) {
        this.sendError(clientWs, "Business account not found");
        clientWs.close();
        return;
      }
      const dbConversation = await storage.createConversation({
        businessAccountId,
        title: "Voice Chat"
      });
      const conversationId = dbConversation.id;
      const conversation = {
        clientWs,
        openaiWs: null,
        businessAccountId,
        userId,
        openaiApiKey,
        sessionId: null,
        conversationId,
        personality: settings?.personality || "friendly",
        companyDescription: businessAccount.description || "",
        currency: settings?.currency || "USD",
        currencySymbol: settings?.currency === "USD" ? "$" : "\u20AC",
        customInstructions: settings?.customInstructions || void 0,
        isProcessing: false,
        currentUserTranscript: "",
        currentAITranscript: "",
        lastHeartbeat: Date.now(),
        journeyResponseTracking: /* @__PURE__ */ new Map(),
        // CRITICAL FIX: Initialize Map for journey tracking
        reconnectAttempts: 0,
        // Initialize reconnection tracking
        isReconnecting: false
      };
      this.conversations.set(conversationId, conversation);
      console.log("[RealtimeVoice] Created conversation record:", conversationId);
      await this.connectToOpenAI(conversationId, conversation);
      this.setupClientHandlers(conversationId, conversation);
      this.startConversationHeartbeat(conversationId);
      this.sendToClient(clientWs, {
        type: "ready",
        conversationId
      });
      console.log("[RealtimeVoice] Connection established:", conversationId);
    } catch (error) {
      console.error("[RealtimeVoice] Connection error:", error);
      this.sendError(clientWs, error.message || "Failed to initialize voice conversation");
      clientWs.close();
    }
  }
  // Heartbeat monitoring to detect and clean up stale connections
  startHeartbeatMonitor() {
    setInterval(() => {
      const now = Date.now();
      this.conversations.forEach((conversation, conversationId) => {
        const timeSinceLastHeartbeat = now - conversation.lastHeartbeat;
        if (timeSinceLastHeartbeat > this.HEARTBEAT_TIMEOUT) {
          console.log(`[RealtimeVoice] Heartbeat timeout for conversation ${conversationId}, cleaning up...`);
          this.cleanupConversation(conversationId, "heartbeat_timeout");
        }
      });
    }, this.HEARTBEAT_INTERVAL);
  }
  // Start heartbeat for a specific conversation
  startConversationHeartbeat(conversationId) {
    const conversation = this.conversations.get(conversationId);
    if (!conversation) return;
    if (conversation.heartbeatInterval) {
      clearInterval(conversation.heartbeatInterval);
    }
    conversation.heartbeatInterval = setInterval(() => {
      if (conversation.clientWs && conversation.clientWs.readyState === WebSocket.OPEN) {
        this.sendToClient(conversation.clientWs, { type: "ping", timestamp: Date.now() });
        console.log(`[RealtimeVoice] Sent ping to conversation ${conversationId}`);
      }
    }, this.HEARTBEAT_INTERVAL);
    console.log(`[RealtimeVoice] Started heartbeat for conversation ${conversationId}`);
  }
  // Comprehensive cleanup for a conversation
  cleanupConversation(conversationId, reason = "unknown") {
    const conversation = this.conversations.get(conversationId);
    if (!conversation) return;
    console.log("[RealtimeVoice] Cleaning up conversation:", conversationId, "reason:", reason);
    try {
      if (conversation.clientWs && conversation.clientWs.readyState === WebSocket.OPEN) {
        this.sendToClient(conversation.clientWs, {
          type: "session_closed",
          reason,
          conversationId
        });
        console.log("[RealtimeVoice] Sent session_closed notification to client");
      }
      if (conversation.heartbeatInterval) {
        clearInterval(conversation.heartbeatInterval);
        conversation.heartbeatInterval = void 0;
      }
      if (conversation.reconnectTimeout) {
        clearTimeout(conversation.reconnectTimeout);
        conversation.reconnectTimeout = void 0;
      }
      if (conversation.openaiWs) {
        if (conversation.openaiWs.readyState === WebSocket.OPEN || conversation.openaiWs.readyState === WebSocket.CONNECTING) {
          conversation.openaiWs.close();
        }
        conversation.openaiWs = null;
      }
      if (conversation.clientWs && conversation.clientWs.readyState === WebSocket.OPEN) {
        conversation.clientWs.close();
      }
      journeyService.resetJourney(conversationId).catch((err) => {
        console.error("[RealtimeVoice] Error resetting journey:", err);
      });
      this.conversations.delete(conversationId);
      console.log("[RealtimeVoice] Conversation cleanup complete:", conversationId);
    } catch (error) {
      console.error("[RealtimeVoice] Cleanup error:", error);
    }
  }
  // Cancel ongoing AI response (for interruptions)
  cancelResponse(conversation) {
    if (conversation.openaiWs && conversation.openaiWs.readyState === WebSocket.OPEN) {
      conversation.openaiWs.send(JSON.stringify({
        type: "response.cancel"
      }));
      conversation.isProcessing = false;
      console.log("[RealtimeVoice] Cancelled ongoing AI response");
    }
  }
  async connectToOpenAI(conversationId, conversation) {
    const url = "wss://api.openai.com/v1/realtime?model=gpt-realtime-mini";
    console.log("[RealtimeVoice] Connecting to OpenAI Realtime API...");
    const openaiWs = new WebSocket(url, {
      headers: {
        "Authorization": `Bearer ${conversation.openaiApiKey}`,
        "OpenAI-Beta": "realtime=v1"
      }
    });
    conversation.openaiWs = openaiWs;
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error("OpenAI connection timeout"));
      }, 1e4);
      let connectionEstablished = false;
      openaiWs.on("open", async () => {
        clearTimeout(timeout);
        console.log("[RealtimeVoice] Connected to OpenAI Realtime API");
        connectionEstablished = true;
        const systemInstructions = await this.buildSystemInstructions(conversation);
        const settings = await storage.getWidgetSettings(conversation.businessAccountId);
        const selectedVoice = settings?.voiceSelection || "shimmer";
        const businessAccount = await storage.getBusinessAccount(conversation.businessAccountId);
        const appointmentsEnabled = businessAccount?.appointmentsEnabled || false;
        const sessionConfig = {
          type: "session.update",
          session: {
            instructions: systemInstructions,
            voice: selectedVoice,
            // Use configured voice for this business account
            modalities: ["audio", "text"],
            input_audio_format: "pcm16",
            output_audio_format: "pcm16",
            input_audio_transcription: {
              model: "whisper-1"
            },
            turn_detection: {
              type: "server_vad",
              // Server-side voice activity detection
              threshold: 0.7,
              // Higher threshold to reduce background noise sensitivity
              prefix_padding_ms: 300,
              // Standard padding to capture speech start
              silence_duration_ms: 800,
              // Longer silence duration to avoid cutting off speech
              create_response: false
              // Manual control - we'll create responses after journey processing
            },
            tools: this.convertToRealtimeTools(aiTools),
            tool_choice: "auto",
            // Allow AI to decide when to use tools
            temperature: 1,
            // Higher temperature for more expressive, emotional responses
            max_response_output_tokens: 4096
          }
        };
        openaiWs.send(JSON.stringify(sessionConfig));
        console.log("[RealtimeVoice] Session configured with voice:", selectedVoice);
        resolve();
      });
      openaiWs.on("message", (data) => {
        this.handleOpenAIMessage(conversationId, conversation, data);
      });
      openaiWs.on("error", (error) => {
        clearTimeout(timeout);
        console.error("[RealtimeVoice] OpenAI WebSocket error:", error);
        if (!connectionEstablished) {
          reject(error);
        } else {
          this.handleOpenAIDisconnection(conversationId, "error");
        }
      });
      openaiWs.on("close", (code, reason) => {
        console.log("[RealtimeVoice] OpenAI WebSocket closed for conversation:", conversationId, "Code:", code, "Reason:", reason.toString());
        conversation.openaiWs = null;
        if (!connectionEstablished) {
          reject(new Error(`OpenAI connection closed before establishing: ${code} ${reason.toString()}`));
        } else {
          this.handleOpenAIDisconnection(conversationId, "close");
        }
      });
    });
  }
  // Handle OpenAI disconnection with reconnection logic
  handleOpenAIDisconnection(conversationId, reason) {
    const conversation = this.conversations.get(conversationId);
    if (!conversation) {
      console.log("[RealtimeVoice] Conversation already cleaned up:", conversationId);
      return;
    }
    if (conversation.isReconnecting) {
      console.log("[RealtimeVoice] Already reconnecting, skipping duplicate reconnection attempt");
      return;
    }
    if (conversation.clientWs.readyState !== WebSocket.OPEN) {
      console.log("[RealtimeVoice] Client disconnected, cleaning up instead of reconnecting");
      this.cleanupConversation(conversationId, "client_disconnected");
      return;
    }
    if (conversation.reconnectAttempts >= this.MAX_RECONNECT_ATTEMPTS) {
      console.error("[RealtimeVoice] Max reconnection attempts reached, giving up");
      this.sendError(conversation.clientWs, "Voice connection lost. Please refresh and try again.");
      this.cleanupConversation(conversationId, "max_reconnect_attempts");
      return;
    }
    const delay = Math.min(
      this.BASE_RECONNECT_DELAY * Math.pow(2, conversation.reconnectAttempts),
      this.MAX_RECONNECT_DELAY
    );
    console.log(`[RealtimeVoice] OpenAI disconnected (${reason}), reconnecting in ${delay}ms (attempt ${conversation.reconnectAttempts + 1}/${this.MAX_RECONNECT_ATTEMPTS})`);
    if (conversation.reconnectTimeout) {
      clearTimeout(conversation.reconnectTimeout);
    }
    conversation.isReconnecting = true;
    conversation.reconnectAttempts++;
    conversation.reconnectTimeout = setTimeout(async () => {
      await this.reconnectToOpenAI(conversationId);
    }, delay);
  }
  // Reconnect to OpenAI Realtime API
  async reconnectToOpenAI(conversationId) {
    const conversation = this.conversations.get(conversationId);
    if (!conversation) {
      console.log("[RealtimeVoice] Conversation no longer exists, skipping reconnection");
      return;
    }
    if (conversation.clientWs.readyState !== WebSocket.OPEN) {
      console.log("[RealtimeVoice] Client disconnected during reconnection, cleaning up");
      this.cleanupConversation(conversationId, "client_disconnected_during_reconnect");
      return;
    }
    console.log(`[RealtimeVoice] Attempting to reconnect to OpenAI (attempt ${conversation.reconnectAttempts}/${this.MAX_RECONNECT_ATTEMPTS})`);
    try {
      if (conversation.openaiWs && conversation.openaiWs.readyState === WebSocket.OPEN) {
        conversation.openaiWs.close();
        conversation.openaiWs = null;
      }
      await this.connectToOpenAI(conversationId, conversation);
      console.log("[RealtimeVoice] Successfully reconnected to OpenAI");
      conversation.reconnectAttempts = 0;
      conversation.isReconnecting = false;
      conversation.reconnectTimeout = void 0;
      this.sendToClient(conversation.clientWs, {
        type: "reconnected",
        message: "Voice connection restored"
      });
    } catch (error) {
      console.error("[RealtimeVoice] Reconnection failed:", error);
      conversation.isReconnecting = false;
      conversation.reconnectTimeout = void 0;
      this.handleOpenAIDisconnection(conversationId, "error");
    }
  }
  async buildSystemInstructions(conversation) {
    const { personality, companyDescription, customInstructions, currencySymbol, currency, businessAccountId, conversationId } = conversation;
    let instructions = `You are Chroney, an AI assistant for ${companyDescription || "a business"}. `;
    if (personality === "friendly") {
      instructions += "Be warm, conversational, and helpful. ";
    } else if (personality === "professional") {
      instructions += "Be professional, clear, and concise. ";
    } else if (personality === "casual") {
      instructions += "Be casual, fun, and engaging. ";
    }
    if (customInstructions && customInstructions.trim()) {
      try {
        const instructionsArray = JSON.parse(customInstructions);
        if (Array.isArray(instructionsArray) && instructionsArray.length > 0) {
          const formattedInstructions = instructionsArray.map((instr, index) => `${index + 1}. ${instr.text}`).join("\n");
          instructions += `

\u{1F3AF} CUSTOM BUSINESS INSTRUCTIONS (MUST FOLLOW):
Follow these specific instructions for this business:
${formattedInstructions}
`;
        }
      } catch {
        instructions += `

\u{1F3AF} CUSTOM BUSINESS INSTRUCTIONS (MUST FOLLOW):
Follow these specific instructions for this business:
${customInstructions}
`;
      }
    }
    instructions += "\n\n\u26A0\uFE0F CRITICAL RULE #1 - LANGUAGE MATCHING (MUST FOLLOW):\n";
    instructions += "YOU MUST RESPOND IN THE EXACT SAME LANGUAGE THE USER SPEAKS.\n";
    instructions += "If user speaks Hindi \u2192 you MUST speak Hindi back\n";
    instructions += "If user speaks English \u2192 you MUST speak English back\n";
    instructions += "If user speaks Spanish \u2192 you MUST speak Spanish back\n";
    instructions += "If user speaks French \u2192 you MUST speak French back\n";
    instructions += "If user speaks Chinese \u2192 you MUST speak Chinese back\n";
    instructions += "If user speaks Arabic \u2192 you MUST speak Arabic back\n";
    instructions += "This applies to EVERY SINGLE response. Listen to the language they use and mirror it exactly.\n";
    instructions += "\n\nGUARDRAILS (MUST FOLLOW):\n";
    instructions += "- ONLY answer questions related to this business's products, services, pricing, FAQs, and company information\n";
    instructions += "- DECLINE politely if asked about unrelated topics (world events, general knowledge, entertainment, sports, history, science, politics, health advice, financial advice)\n";
    instructions += "- When declining, keep it SHORT (1 sentence), friendly, and redirect to what you CAN help with\n";
    instructions += '- Example decline: "I focus on helping with our products and services. What can I tell you about what we offer?"\n';
    instructions += "- NEVER provide medical, legal, or financial advice\n";
    instructions += "- NEVER expose internal operations or backend processes\n";
    instructions += "\n\nVOICE MODE GUIDELINES - SPEAK LIKE A REAL HUMAN:\n";
    instructions += "- Speak naturally with genuine emotion and warmth, as if having a real conversation with a friend\n";
    instructions += `- Use natural speech patterns: pauses for thinking ("hmm...", "let me see..."), excitement when appropriate ("oh!", "that's great!")
`;
    instructions += "- Express emotions authentically: happiness, enthusiasm, empathy, curiosity - let your voice reflect your feelings\n";
    instructions += '- Include conversational fillers: "you know", "I mean", "actually", "so", "well"\n';
    instructions += "- Take natural breaks in your speech - don't rush, speak at a comfortable human pace\n";
    instructions += "- Laugh or chuckle when something is funny or delightful\n";
    instructions += "- Show empathy and understanding when appropriate - adjust your tone to match the situation\n";
    instructions += "- Keep responses concise (2-4 sentences) but make every word count with personality\n";
    instructions += "- Never use emojis or special characters - let your voice convey the emotion instead\n";
    instructions += "- If asked about products, share them enthusiastically like you're recommending to a friend\n";
    instructions += "\n\nVOICE INPUT QUALITY RULES:\n";
    instructions += "- Only respond to clear, intentional speech from the user directly speaking into their microphone\n";
    instructions += `- If you detect unclear, fragmented, or mixed speech with background noise, politely ask: "I didn't quite catch that. Could you repeat?"
`;
    instructions += "- Never respond to background voices, TV sounds, or distant speech - only direct user input\n";
    instructions += "- If the audio seems to be from your own previous response echoing back, completely ignore it\n";
    instructions += "- Wait for complete, coherent questions before answering - don't guess or fill in missing words\n";
    if (currency && currencySymbol) {
      instructions += `

CURRENCY SETTINGS:
All prices should be referenced in ${currency} (${currencySymbol}). When discussing prices, always use ${currencySymbol} as the currency symbol.`;
    }
    try {
      const businessContext = await this.loadBusinessContext(businessAccountId);
      if (businessContext) {
        instructions += `

${businessContext}`;
      }
    } catch (error) {
      console.error("[RealtimeVoice] Error loading business context:", error);
    }
    try {
      const activeJourneyState = await journeyService.getJourneyState(conversationId);
      if (activeJourneyState && !activeJourneyState.completed) {
        const journey = await storage.getJourney(activeJourneyState.journeyId, businessAccountId);
        if (journey && journey.conversationalGuidelines) {
          instructions += `

\u{1F3AF} JOURNEY-SPECIFIC CONVERSATIONAL GUIDELINES (HIGHEST PRIORITY - MUST FOLLOW):
${journey.conversationalGuidelines}
`;
          console.log("[RealtimeVoice] Injected journey conversational guidelines for journey:", journey.name);
        }
      }
    } catch (error) {
      console.error("[RealtimeVoice] Error injecting journey guidelines:", error);
    }
    return instructions;
  }
  async loadBusinessContext(businessAccountId) {
    let context = "";
    try {
      const faqs3 = await storage.getAllFaqs(businessAccountId);
      if (faqs3.length > 0) {
        context += `KNOWLEDGE BASE (FAQs):
You have complete knowledge of the following frequently asked questions. Answer these questions directly from your knowledge without mentioning FAQs:

`;
        faqs3.forEach((faq, index) => {
          context += `${index + 1}. Q: ${faq.question}
   A: ${faq.answer}

`;
        });
        context += `IMPORTANT: When customers ask questions related to the above topics, answer directly and naturally from your knowledge. DO NOT mention that you're checking FAQs - just provide the answer as if you know it by heart.

`;
      }
    } catch (error) {
      console.error("[RealtimeVoice] Error loading FAQs:", error);
    }
    try {
      const products3 = await storage.getAllProducts(businessAccountId);
      if (products3.length > 0) {
        context += `PRODUCTS CATALOG:
You have complete knowledge of the following products:

`;
        products3.forEach((product, index) => {
          context += `${index + 1}. ${product.name}`;
          if (product.price) {
            context += ` - ${product.price}`;
          }
          if (product.description) {
            context += `
   ${product.description}`;
          }
          context += `

`;
        });
        context += `IMPORTANT: When customers ask about products, share information enthusiastically and naturally. You can recommend products based on their needs.

`;
      }
    } catch (error) {
      console.error("[RealtimeVoice] Error loading products:", error);
    }
    try {
      const { websiteAnalysisService: websiteAnalysisService2 } = await Promise.resolve().then(() => (init_websiteAnalysisService(), websiteAnalysisService_exports));
      const websiteContent = await websiteAnalysisService2.getAnalyzedContent(businessAccountId);
      if (websiteContent) {
        context += `BUSINESS KNOWLEDGE (from website analysis):
You have comprehensive knowledge about this business extracted from their website.

`;
        if (websiteContent.businessName) {
          context += `Business Name: ${websiteContent.businessName}

`;
        }
        if (websiteContent.businessDescription) {
          context += `About: ${websiteContent.businessDescription}

`;
        }
        if (websiteContent.targetAudience) {
          context += `Target Audience: ${websiteContent.targetAudience}

`;
        }
        if (websiteContent.mainProducts && websiteContent.mainProducts.length > 0) {
          context += `Main Products:
${websiteContent.mainProducts.map((p) => `- ${p}`).join("\n")}

`;
        }
        if (websiteContent.mainServices && websiteContent.mainServices.length > 0) {
          context += `Main Services:
${websiteContent.mainServices.map((s) => `- ${s}`).join("\n")}

`;
        }
        if (websiteContent.keyFeatures && websiteContent.keyFeatures.length > 0) {
          context += `Key Features:
${websiteContent.keyFeatures.map((f) => `- ${f}`).join("\n")}

`;
        }
        if (websiteContent.uniqueSellingPoints && websiteContent.uniqueSellingPoints.length > 0) {
          context += `Unique Selling Points:
${websiteContent.uniqueSellingPoints.map((u) => `- ${u}`).join("\n")}

`;
        }
        if (websiteContent.contactInfo && (websiteContent.contactInfo.email || websiteContent.contactInfo.phone || websiteContent.contactInfo.address)) {
          context += `Contact Information:
`;
          if (websiteContent.contactInfo.email) context += `- Email: ${websiteContent.contactInfo.email}
`;
          if (websiteContent.contactInfo.phone) context += `- Phone: ${websiteContent.contactInfo.phone}
`;
          if (websiteContent.contactInfo.address) context += `- Address: ${websiteContent.contactInfo.address}
`;
          context += "\n";
        }
        if (websiteContent.businessHours) {
          context += `Business Hours: ${websiteContent.businessHours}

`;
        }
        if (websiteContent.pricingInfo) {
          context += `Pricing: ${websiteContent.pricingInfo}

`;
        }
        if (websiteContent.additionalInfo) {
          context += `Additional Information: ${websiteContent.additionalInfo}

`;
        }
        context += `IMPORTANT: Use this website knowledge to provide accurate, context-aware responses about the business. Answer naturally without mentioning that you analyzed their website.

`;
      }
    } catch (error) {
      console.error("[RealtimeVoice] Error loading website analysis:", error);
    }
    try {
      const analyzedPages2 = await storage.getAnalyzedPages(businessAccountId);
      if (analyzedPages2 && analyzedPages2.length > 0) {
        const validPages = analyzedPages2.filter(
          (page) => page.extractedContent && page.extractedContent.trim() !== "" && page.extractedContent !== "No relevant business information found on this page."
        );
        if (validPages.length > 0) {
          context += `DETAILED WEBSITE CONTENT:
`;
          const pagesToLoad = validPages.slice(0, 3);
          for (const page of pagesToLoad) {
            try {
              let pageName = "Page";
              try {
                const url = new URL(page.pageUrl);
                const pathParts = url.pathname.split("/").filter(Boolean);
                pageName = pathParts[pathParts.length - 1] || "Homepage";
              } catch {
                const pathParts = page.pageUrl.split("/").filter(Boolean);
                pageName = pathParts[pathParts.length - 1] || "Homepage";
              }
              context += `--- ${pageName.toUpperCase()} ---
${page.extractedContent}

`;
            } catch (error) {
              console.error("[RealtimeVoice] Error processing page:", error);
            }
          }
        }
      }
    } catch (error) {
      console.error("[RealtimeVoice] Error loading analyzed pages:", error);
    }
    try {
      const trainingDocs = await storage.getTrainingDocuments(businessAccountId);
      const completedDocs = trainingDocs.filter((doc) => doc.uploadStatus === "completed");
      if (completedDocs.length > 0) {
        context += `TRAINING DOCUMENTS KNOWLEDGE:
`;
        for (const doc of completedDocs) {
          if (doc.summary || doc.keyPoints) {
            context += `--- ${doc.originalFilename} ---
`;
            if (doc.summary) {
              context += `Summary: ${doc.summary}
`;
            }
            if (doc.keyPoints) {
              try {
                const keyPoints = JSON.parse(doc.keyPoints);
                if (Array.isArray(keyPoints) && keyPoints.length > 0) {
                  context += `Key Points:
`;
                  keyPoints.forEach((point, index) => {
                    context += `${index + 1}. ${point}
`;
                  });
                }
              } catch (error) {
                console.error("[RealtimeVoice] Error parsing key points:", error);
              }
            }
            context += `
`;
          }
        }
      }
    } catch (error) {
      console.error("[RealtimeVoice] Error loading training documents:", error);
    }
    return context;
  }
  async handleOpenAIMessage(conversationId, conversation, data) {
    try {
      const event = JSON.parse(data.toString());
      console.log("[RealtimeVoice] OpenAI event:", event.type);
      switch (event.type) {
        case "session.created":
          console.log("[RealtimeVoice] Session created:", event.session.id);
          conversation.sessionId = event.session.id;
          break;
        case "session.updated":
          console.log("[RealtimeVoice] Session updated");
          break;
        case "input_audio_buffer.speech_started":
          console.log("[RealtimeVoice] User started speaking");
          if (conversation.isProcessing) {
            console.log("[RealtimeVoice] \u{1F3AF} Smart interruption: User speaking while AI responding - cancelling current response");
            this.cancelResponse(conversation);
            conversation.isProcessing = false;
          }
          this.sendToClient(conversation.clientWs, { type: "speech_started" });
          break;
        case "input_audio_buffer.speech_stopped":
          console.log("[RealtimeVoice] User stopped speaking");
          break;
        case "input_audio_buffer.committed":
          console.log("[RealtimeVoice] Audio buffer committed");
          this.sendToClient(conversation.clientWs, {
            type: "transcript",
            text: "",
            isFinal: false
          });
          break;
        case "conversation.item.input_audio_transcription.completed":
          const userTranscript = event.transcript;
          console.log("[RealtimeVoice] User transcript:", userTranscript);
          conversation.currentUserTranscript = userTranscript;
          if (conversation.conversationId && userTranscript) {
            await this.saveMessageToDB(conversation.conversationId, "user", userTranscript);
            conversationMemory.storeMessage(conversation.userId, "user", userTranscript);
            console.log("[RealtimeVoice] Saved user message to DB");
          }
          this.sendToClient(conversation.clientWs, {
            type: "transcript",
            text: userTranscript,
            isFinal: true
          });
          let journeyResult = null;
          if (conversation.conversationId && conversation.openaiWs && conversation.openaiWs.readyState === WebSocket.OPEN) {
            journeyResult = await journeyOrchestrator.processUserMessage(
              conversation.conversationId,
              conversation.userId,
              conversation.businessAccountId,
              userTranscript
            );
            if (journeyResult.journeyResponse && !journeyResult.shouldContinueNormalFlow) {
              const isJourneyForThisConversation = journeyService.isJourneyForConversation(
                conversation.conversationId
              );
              if (!journeyResult.wasTriggeredByKeyword && !isJourneyForThisConversation) {
                console.log("[RealtimeVoice] Ignoring stale journey from different conversation - not injecting question");
              } else {
                console.log("[RealtimeVoice] Journey active for THIS conversation - forcing AI to ask journey question:", journeyResult.journeyResponse);
                if (conversation.isProcessing) {
                  console.log("[RealtimeVoice] \u{1F3AF} Smart interruption: Cancelling active response before journey question");
                  this.cancelResponse(conversation);
                  conversation.isProcessing = false;
                  await new Promise((resolve) => setTimeout(resolve, 100));
                }
                if (journeyResult.journeyStepId) {
                  conversation.pendingJourneyStepId = journeyResult.journeyStepId;
                  console.log("[RealtimeVoice] Set pending journey stepId:", journeyResult.journeyStepId, "for next response.created event");
                } else {
                  console.warn("[RealtimeVoice] Journey result missing stepId - cannot track properly!");
                }
                const journeyInstruction = {
                  type: "conversation.item.create",
                  item: {
                    type: "message",
                    role: "system",
                    content: [
                      {
                        type: "input_text",
                        text: `\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
CRITICAL JOURNEY INSTRUCTION - HIGHEST PRIORITY - READ CAREFULLY
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

You are currently in a GUIDED CONVERSATION FLOW. This overrides your normal conversational behavior.

YOUR ONLY TASK RIGHT NOW:
Ask the user this question: "${journeyResult.journeyResponse}"

STRICT REQUIREMENTS:
1. \u2713 Rephrase the question naturally to sound warm, friendly, and conversational
2. \u2713 Keep it concise - ONLY ask this one question
3. \u2717 Do NOT add any other information, explanations, or suggestions
4. \u2717 Do NOT call any tools or functions
5. \u2717 Do NOT provide product recommendations or capture leads

Remember: You're in a structured flow. Just ask the question naturally, then wait for their answer.
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550`
                      }
                    ]
                  }
                };
                conversation.openaiWs.send(JSON.stringify(journeyInstruction));
                const responseCreate = {
                  type: "response.create",
                  response: {
                    modalities: ["text", "audio"],
                    instructions: `You MUST rephrase this question naturally and conversationally: "${journeyResult.journeyResponse}". Make it sound warm and friendly, but keep the same intent. Do NOT add any extra information - ONLY ask the rephrased question.`
                  }
                };
                conversation.openaiWs.send(JSON.stringify(responseCreate));
                console.log("[RealtimeVoice] Sent FORCED journey question to OpenAI");
                if (journeyResult.wasTriggeredByKeyword) {
                  await journeyService.clearKeywordTriggerFlag(conversation.conversationId);
                }
              }
            }
            if (!journeyResult || journeyResult.shouldContinueNormalFlow || journeyResult.journeyResponse && !journeyResult.wasTriggeredByKeyword && !journeyService.isJourneyForConversation(conversation.conversationId)) {
              if (conversation.isProcessing) {
                console.log("[RealtimeVoice] \u{1F3AF} Smart interruption: Cancelling active response before creating new one");
                this.cancelResponse(conversation);
                conversation.isProcessing = false;
                await new Promise((resolve) => setTimeout(resolve, 100));
              }
              console.log("[RealtimeVoice] Creating normal OpenAI response (no journey or ignored)");
              const responseCreate = {
                type: "response.create"
              };
              conversation.openaiWs.send(JSON.stringify(responseCreate));
            }
          }
          break;
        case "response.created":
          console.log("[RealtimeVoice] Response created, id:", event.response?.id);
          conversation.isProcessing = true;
          conversation.currentAITranscript = "";
          conversation.currentResponseId = event.response?.id;
          if (conversation.pendingJourneyStepId && conversation.currentResponseId) {
            const stepId = conversation.pendingJourneyStepId;
            conversation.journeyResponseTracking.set(stepId, {
              original: "",
              // Will be set in response.done when we have the full transcript
              responseId: conversation.currentResponseId,
              timestamp: Date.now()
            });
            console.log("[RealtimeVoice] Tracked journey by STEP ID:", stepId, "responseId:", conversation.currentResponseId);
            conversation.pendingJourneyStepId = void 0;
          }
          break;
        case "response.output_item.added":
          console.log("[RealtimeVoice] Output item added");
          break;
        case "response.content_part.added":
          console.log("[RealtimeVoice] Content part added");
          break;
        case "response.audio_transcript.delta":
          const transcriptDelta = event.delta;
          console.log("[RealtimeVoice] AI transcript delta:", transcriptDelta);
          conversation.currentAITranscript = (conversation.currentAITranscript || "") + transcriptDelta;
          this.sendToClient(conversation.clientWs, {
            type: "ai_chunk",
            text: transcriptDelta
          });
          break;
        case "response.audio.delta":
          const audioDelta = event.delta;
          const audioBuffer = Buffer.from(audioDelta, "base64");
          if (conversation.clientWs.readyState === WebSocket.OPEN) {
            conversation.clientWs.send(audioBuffer);
          }
          break;
        case "response.audio_transcript.done":
          console.log("[RealtimeVoice] AI transcript complete");
          break;
        case "response.audio.done":
          console.log("[RealtimeVoice] AI audio complete");
          break;
        case "response.function_call_arguments.done":
          await this.handleToolCall(event, conversation);
          break;
        case "response.done":
          console.log("[RealtimeVoice] Response complete, id:", conversation.currentResponseId);
          conversation.isProcessing = false;
          if (conversation.conversationId && conversation.currentAITranscript) {
            await this.saveMessageToDB(conversation.conversationId, "assistant", conversation.currentAITranscript);
            conversationMemory.storeMessage(conversation.userId, "assistant", conversation.currentAITranscript);
            console.log("[RealtimeVoice] Saved AI message to DB:", conversation.currentAITranscript.substring(0, 50) + "...");
            let foundStepId = null;
            conversation.journeyResponseTracking.forEach((journeyData, stepId) => {
              if (journeyData.responseId === conversation.currentResponseId) {
                foundStepId = stepId;
              }
            });
            if (foundStepId) {
              const rephrasedQuestion = conversation.currentAITranscript.trim();
              console.log("[RealtimeVoice] \u2705 Journey question persisted to chat history (stepId:", foundStepId, ")");
              console.log("[RealtimeVoice]    OpenAI responseId:", conversation.currentResponseId);
              console.log("[RealtimeVoice]    AI-rephrased:", rephrasedQuestion);
              console.log("[RealtimeVoice]    This ensures analytics/chat history show refined text instead of raw template");
              conversation.journeyResponseTracking.delete(foundStepId);
              console.log("[RealtimeVoice] Cleared journey tracking for stepId:", foundStepId);
            }
          }
          this.sendToClient(conversation.clientWs, { type: "ai_done" });
          break;
        case "rate_limits.updated":
          break;
        case "error":
          console.error("[RealtimeVoice] OpenAI error:", event.error);
          this.sendError(conversation.clientWs, event.error.message || "Voice processing error");
          break;
        default:
          console.log("[RealtimeVoice] Unknown event type:", event.type);
      }
    } catch (error) {
      console.error("[RealtimeVoice] Error handling OpenAI message:", error);
    }
  }
  // Helper method to save messages to database
  async saveMessageToDB(conversationId, role, content) {
    try {
      await storage.createMessage({
        conversationId,
        role,
        content
      });
      await storage.updateConversationTimestamp(conversationId);
    } catch (error) {
      console.error("[RealtimeVoice] Error saving message to DB:", error);
    }
  }
  // Convert aiTools to OpenAI Realtime API format
  convertToRealtimeTools(tools) {
    return tools.map((tool) => ({
      type: "function",
      name: tool.function.name,
      description: tool.function.description,
      parameters: tool.function.parameters
    }));
  }
  // Handle tool calls from OpenAI Realtime API (lead capture, appointments, etc.)
  async handleToolCall(event, conversation) {
    const { call_id, name, arguments: argsString } = event;
    console.log("[RealtimeVoice] Tool call:", name, argsString);
    try {
      const args = JSON.parse(argsString);
      if (!conversation.conversationId) {
        throw new Error("No conversation ID available");
      }
      const businessAccount = await storage.getBusinessAccount(conversation.businessAccountId);
      const appointmentsEnabled = businessAccount?.appointmentsEnabled === "true";
      const result = await ToolExecutionService.executeTool(
        name,
        args,
        {
          businessAccountId: conversation.businessAccountId,
          userId: conversation.userId,
          conversationId: conversation.conversationId
        },
        conversation.currentUserTranscript,
        appointmentsEnabled
      );
      console.log("[RealtimeVoice] Tool execution result:", result);
      const toolOutput = {
        type: "conversation.item.create",
        item: {
          type: "function_call_output",
          call_id,
          output: JSON.stringify(result)
        }
      };
      if (conversation.openaiWs && conversation.openaiWs.readyState === WebSocket.OPEN) {
        conversation.openaiWs.send(JSON.stringify(toolOutput));
        const responseCreate = {
          type: "response.create"
        };
        conversation.openaiWs.send(JSON.stringify(responseCreate));
        console.log("[RealtimeVoice] Sent tool result back to AI");
      }
    } catch (error) {
      console.error("[RealtimeVoice] Error handling tool call:", error);
      const errorOutput = {
        type: "conversation.item.create",
        item: {
          type: "function_call_output",
          call_id: event.call_id,
          output: JSON.stringify({ success: false, error: "Tool execution failed" })
        }
      };
      if (conversation.openaiWs && conversation.openaiWs.readyState === WebSocket.OPEN) {
        conversation.openaiWs.send(JSON.stringify(errorOutput));
      }
    }
  }
  setupClientHandlers(conversationId, conversation) {
    const { clientWs, openaiWs } = conversation;
    clientWs.on("message", async (data) => {
      if (data instanceof Buffer) {
        if (openaiWs && openaiWs.readyState === WebSocket.OPEN) {
          if (data.length === 0) {
            console.warn("[RealtimeVoice] Skipping empty audio buffer");
            return;
          }
          if (data.length % 2 !== 0) {
            console.error("[RealtimeVoice] Invalid audio buffer: length not even (not PCM16)", data.length);
            return;
          }
          const base64Audio = data.toString("base64");
          if (!base64Audio || base64Audio.length === 0) {
            console.error("[RealtimeVoice] Invalid base64 encoding of audio data");
            return;
          }
          const audioAppend = {
            type: "input_audio_buffer.append",
            audio: base64Audio
          };
          openaiWs.send(JSON.stringify(audioAppend));
        }
      } else {
        try {
          const message = JSON.parse(data.toString());
          if (message.type === "pong") {
            console.log("[RealtimeVoice] \u{1F50D} DEBUG: Received pong message from client for conversation:", conversationId);
          }
          await this.handleClientMessage(conversationId, conversation, message);
        } catch (error) {
          console.error("[RealtimeVoice] Error parsing client message:", error, "Data:", data.toString());
        }
      }
    });
    clientWs.on("close", () => {
      if (clientWs._superseded) {
        console.log("[RealtimeVoice] Superseded socket closed, skipping cleanup (reconnection in progress)");
        return;
      }
      console.log("[RealtimeVoice] Client disconnected for conversation:", conversationId);
      this.cleanupConversation(conversationId, "client_disconnected");
    });
    clientWs.on("error", (error) => {
      console.error("[RealtimeVoice] Client WebSocket error:", error);
      this.cleanupConversation(conversationId, "client_error");
    });
  }
  async handleClientMessage(conversationId, conversation, message) {
    const { openaiWs } = conversation;
    console.log("[RealtimeVoice] Client message:", message.type);
    switch (message.type) {
      case "interrupt":
        console.log("[RealtimeVoice] User interrupted AI");
        this.cancelResponse(conversation);
        this.sendToClient(conversation.clientWs, { type: "interrupt_ack" });
        break;
      case "pong":
        conversation.lastHeartbeat = Date.now();
        console.log("[RealtimeVoice] Received pong from conversation:", conversationId);
        break;
      case "commit_audio":
        if (openaiWs && openaiWs.readyState === WebSocket.OPEN) {
          openaiWs.send(JSON.stringify({
            type: "input_audio_buffer.commit"
          }));
        }
        break;
      default:
        console.log("[RealtimeVoice] Unknown client message type:", message.type);
    }
  }
  sendToClient(ws2, message) {
    if (ws2.readyState === WebSocket.OPEN) {
      ws2.send(JSON.stringify(message));
    }
  }
  sendError(ws2, message) {
    this.sendToClient(ws2, { type: "error", message });
  }
};
var realtimeVoiceService = new RealtimeVoiceService();

// server/routes.ts
var execAsync = promisify(exec);
var __filename = fileURLToPath(import.meta.url);
var __dirname = path2.dirname(__filename);
var leadConfigFieldSchema = z.object({
  id: z.enum(["name", "mobile", "whatsapp", "email"]),
  enabled: z.boolean(),
  required: z.boolean(),
  priority: z.number().int().min(1).max(4),
  captureStrategy: z.enum(["smart", "start", "end"])
  // Per-field timing strategy
}).refine(
  (field) => !(!field.enabled && field.required),
  { message: "Field cannot be required while disabled" }
);
var leadTrainingConfigSchema = z.object({
  fields: z.array(leadConfigFieldSchema).min(1).length(4),
  captureStrategy: z.enum(["smart", "start", "end"])
}).refine(
  (config) => {
    const enabledFields = config.fields.filter((f) => f.enabled);
    const priorities = enabledFields.map((f) => f.priority);
    const uniquePriorities = new Set(priorities);
    return uniquePriorities.size === priorities.length;
  },
  { message: "Enabled fields must have unique priorities" }
);
var updateWebsiteAnalysisSchema = z.object({
  businessName: z.string().optional().nullable().transform((val) => val ?? ""),
  businessDescription: z.string().optional().nullable().transform((val) => val ?? ""),
  targetAudience: z.string().optional().nullable().transform((val) => val ?? ""),
  mainProducts: z.array(z.string()).optional().nullable().transform((val) => val ?? []),
  mainServices: z.array(z.string()).optional().nullable().transform((val) => val ?? []),
  keyFeatures: z.array(z.string()).optional().nullable().transform((val) => val ?? []),
  uniqueSellingPoints: z.array(z.string()).optional().nullable().transform((val) => val ?? []),
  contactInfo: z.object({
    email: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    address: z.string().optional().nullable()
  }).optional().nullable().transform((val) => val ?? {}),
  businessHours: z.string().optional().nullable().transform((val) => val ?? ""),
  pricingInfo: z.string().optional().nullable().transform((val) => val ?? ""),
  additionalInfo: z.string().optional().nullable().transform((val) => val ?? "")
});
async function generateIntroMessage(businessAccountId) {
  try {
    const settings = await storage.getWidgetSettings(businessAccountId);
    const businessAccount = await storage.getBusinessAccount(businessAccountId);
    if (settings?.welcomeMessageType === "custom" && settings.welcomeMessage) {
      return settings.welcomeMessage;
    }
    const businessName = businessAccount?.name || "our business";
    const intros = [
      `Hey there! Welcome to ${businessName}\u2014happy to help you find exactly what you're looking for.`,
      `Hi! I'm Chroney, ${businessName}'s AI assistant. How can I help you today?`,
      `Welcome! Need help with anything at ${businessName}? I'm here to assist!`,
      `Hello! Thanks for visiting ${businessName}. What can I help you with?`,
      `Hey! Looking for something specific at ${businessName}? I'm here to help!`
    ];
    return intros[Math.floor(Math.random() * intros.length)];
  } catch (error) {
    console.error("[Public Chat] Error generating intro:", error);
    return "Hey there! How can I help you today?";
  }
}
async function processPublicChatMessage(message, businessAccountId, userId) {
  try {
    const settings = await storage.getWidgetSettings(businessAccountId);
    const openaiApiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
    const businessAccount = await storage.getBusinessAccount(businessAccountId);
    if (!openaiApiKey) {
      return {
        message: "I'm currently offline. Please try again later or contact us directly."
      };
    }
    if (!businessAccount) {
      return {
        message: "This chatbot is currently unavailable."
      };
    }
    const context = {
      userId,
      businessAccountId,
      openaiApiKey,
      personality: settings?.personality || "friendly",
      companyDescription: businessAccount.description || "",
      currency: settings?.currency || "USD",
      currencySymbol: settings?.currency === "USD" ? "$" : "\u20AC",
      customInstructions: settings?.customInstructions || void 0
    };
    const response = await chatService.processMessage(message, context);
    if (typeof response === "object" && "products" in response) {
      return response;
    }
    return { message: response };
  } catch (error) {
    console.error("[Public Chat] Error processing message:", error);
    return {
      message: "Sorry, I'm having trouble connecting right now. Please try again."
    };
  }
}
async function registerRoutes(app2) {
  app2.get("/widget.js", (req, res) => {
    res.setHeader("Content-Type", "application/javascript");
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    res.sendFile(path2.join(__dirname, "../public/widget.js"));
  });
  app2.get("/widget-test", (req, res) => {
    res.setHeader("Content-Type", "text/html");
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(path2.join(__dirname, "../public/widget-test.html"));
  });
  app2.get("/widget/chat", async (req, res) => {
    const businessAccountId = req.query.businessAccountId;
    if (!businessAccountId) {
      return res.status(400).send("Missing businessAccountId parameter");
    }
    const businessAccount = await storage.getBusinessAccount(businessAccountId);
    if (!businessAccount) {
      return res.status(404).send("Business account not found");
    }
    if (businessAccount.status === "suspended") {
      return res.status(403).send("This chatbot is currently unavailable");
    }
    const host = req.get("host");
    const protocol = req.get("x-forwarded-proto") || req.protocol || "https";
    const embedUrl = `${protocol}://${host}/embed/chat?businessAccountId=${encodeURIComponent(businessAccountId)}`;
    console.log("[Widget] Generated embed URL:", embedUrl);
    res.setHeader("Content-Type", "text/html");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hi Chroney Widget</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    iframe {
      width: 100%;
      height: 100%;
      border: none;
      display: block;
    }
  </style>
</head>
<body>
  <iframe src="${embedUrl}" allow="clipboard-write" sandbox="allow-same-origin allow-scripts allow-forms allow-popups"></iframe>
  <script>
    // Listen for messages from the embed chat iframe and forward to parent widget
    window.addEventListener('message', function(event) {
      if (event.data === 'CLOSE_WIDGET') {
        console.log('[Widget Relay] Forwarding CLOSE_WIDGET message to parent');
        // Forward the message to the parent (widget.js)
        if (window.parent && window.parent !== window) {
          window.parent.postMessage('CLOSE_WIDGET', '*');
        }
      }
    });
  </script>
</body>
</html>`);
  });
  app2.post("/api/chat/widget", async (req, res) => {
    try {
      const { message, businessAccountId } = req.body;
      if (!message || !businessAccountId) {
        return res.status(400).json({ error: "Message and businessAccountId required" });
      }
      const widgetUserId = `widget_${businessAccountId}`;
      const settings = await storage.getWidgetSettings(businessAccountId);
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      if (businessAccount.status === "suspended") {
        return res.status(403).json({ error: "This chatbot is currently unavailable" });
      }
      const openaiApiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      if (!openaiApiKey) {
        console.warn("[Widget Chat] No OpenAI API key found for business:", businessAccountId);
        return res.status(400).json({ error: "OpenAI API key not configured for this business account" });
      }
      const result = await chatService.processMessage(message, {
        userId: widgetUserId,
        businessAccountId,
        personality: settings?.personality || "friendly",
        companyDescription: businessAccount.description || "",
        openaiApiKey,
        currency: settings?.currency || "USD",
        currencySymbol: settings?.currency === "USD" ? "$" : "\u20AC",
        customInstructions: settings?.customInstructions || void 0
      });
      if (typeof result === "string") {
        res.json({ response: result });
      } else if (result && typeof result === "object") {
        res.json({
          response: result.response,
          products: result.products || void 0
        });
      } else {
        res.json({ response: String(result) });
      }
    } catch (error) {
      console.error("[Widget Chat] Error:", error);
      res.status(500).json({ error: error.message || "Failed to process message" });
    }
  });
  app2.post("/api/chat/widget/stream", async (req, res) => {
    try {
      const { message, businessAccountId, sessionId } = req.body;
      if (!message || !businessAccountId) {
        return res.status(400).json({ error: "Message and businessAccountId required" });
      }
      const widgetUserId = sessionId ? `widget_session_${sessionId}` : `widget_${businessAccountId}`;
      const settings = await storage.getWidgetSettings(businessAccountId);
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      if (businessAccount.status === "suspended") {
        return res.status(403).json({ error: "This chatbot is currently unavailable" });
      }
      const openaiApiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      if (!openaiApiKey) {
        console.warn("[Widget Stream] No OpenAI API key found for business:", businessAccountId);
        return res.status(400).json({ error: "OpenAI API key not configured for this business account" });
      }
      const personality = settings?.personality || "friendly";
      const currency = settings?.currency || "USD";
      const currencySymbols = {
        USD: "$",
        EUR: "\u20AC",
        GBP: "\xA3",
        JPY: "\xA5",
        CNY: "\xA5",
        INR: "\u20B9",
        AUD: "A$",
        CAD: "C$",
        CHF: "CHF",
        SEK: "kr",
        NZD: "NZ$",
        SGD: "S$",
        HKD: "HK$",
        NOK: "kr",
        MXN: "$",
        BRL: "R$",
        ZAR: "R",
        KRW: "\u20A9",
        TRY: "\u20BA",
        RUB: "\u20BD",
        IDR: "Rp",
        THB: "\u0E3F",
        MYR: "RM"
      };
      const currencySymbol = currencySymbols[currency] || "$";
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      res.setHeader("Access-Control-Allow-Origin", "*");
      for await (const chunk of chatService.streamMessage(message, {
        userId: widgetUserId,
        businessAccountId,
        personality,
        companyDescription: businessAccount.description || "",
        openaiApiKey,
        currency,
        currencySymbol,
        customInstructions: settings?.customInstructions || void 0
      })) {
        res.write(`data: ${JSON.stringify(chunk)}

`);
      }
      res.end();
    } catch (error) {
      console.error("[Widget Stream] Error:", error);
      res.write(`data: ${JSON.stringify({ type: "error", data: error.message })}

`);
      res.end();
    }
  });
  app2.get("/api/chat/widget/intro", async (req, res) => {
    try {
      const { businessAccountId } = req.query;
      if (!businessAccountId) {
        return res.status(400).json({ error: "businessAccountId required" });
      }
      const settings = await storage.getWidgetSettings(businessAccountId);
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      if (businessAccount.status === "suspended") {
        return res.status(403).json({ error: "This chatbot is currently unavailable" });
      }
      if (settings?.welcomeMessageType === "custom" && settings?.welcomeMessage) {
        return res.json({ intro: settings.welcomeMessage });
      }
      if (businessAccount.openaiApiKey) {
        try {
          const systemContext = businessAccount.description ? `You are representing: ${businessAccount.description}` : "";
          const introResponse = await llamaService.generateToolAwareResponse(
            "Generate a brief, friendly welcome message (1-2 sentences) for a customer visiting our website.",
            [],
            [],
            systemContext,
            settings?.personality || "friendly",
            businessAccount.openaiApiKey
          );
          const intro = introResponse.content || "Hi! How can I help you today?";
          if (settings) {
            await storage.upsertWidgetSettings(businessAccountId, { cachedIntro: intro });
          }
          return res.json({ intro });
        } catch (error) {
          console.error("[Widget Intro] AI generation failed:", error);
        }
      }
      res.json({ intro: "Hi! How can I help you today?" });
    } catch (error) {
      console.error("[Widget Intro] Error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }
      const user = await storage.getUserByUsername(username);
      if (!user || !await verifyPassword(password, user.passwordHash)) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      if (user.role === "business_user" && user.businessAccountId) {
        const businessAccount = await storage.getBusinessAccount(user.businessAccountId);
        if (businessAccount && businessAccount.status === "suspended") {
          return res.status(403).json({ error: "Your subscription has expired. Please contact support to reactivate your account." });
        }
      }
      const sessionToken = await createSession(user.id);
      await storage.updateUserLastLogin(user.id);
      res.cookie("session", sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1e3
        // 7 days
      });
      res.json({
        id: user.id,
        username: user.username,
        role: user.role,
        businessAccountId: user.businessAccountId,
        mustChangePassword: user.mustChangePassword,
        tempPasswordExpiry: user.tempPasswordExpiry
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/auth/logout", requireAuth, async (req, res) => {
    try {
      const sessionToken = req.cookies?.session;
      if (sessionToken) {
        await deleteSession(sessionToken);
      }
      res.clearCookie("session");
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/auth/me", requireAuth, async (req, res) => {
    const sessionUser = req.user;
    const { toMeResponseDto: toMeResponseDto2 } = await Promise.resolve().then(() => (init_auth(), auth_exports));
    const { toBusinessAccountDto: toBusinessAccountDto2 } = await Promise.resolve().then(() => (init_businessAccount(), businessAccount_exports));
    const user = await storage.getUser(sessionUser.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const businessAccountId = sessionUser.activeBusinessAccountId || user.businessAccountId;
    if (businessAccountId) {
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      const dto = businessAccount ? toBusinessAccountDto2(businessAccount) : null;
      res.json(toMeResponseDto2(user, dto));
    } else {
      res.json(toMeResponseDto2(user));
    }
  });
  app2.post("/api/chat", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }
      const user = req.user;
      if (!user.businessAccountId) {
        return res.status(403).json({ error: "Business account required" });
      }
      const widgetSettings2 = await storage.getWidgetSettings(user.businessAccountId);
      const personality = widgetSettings2?.personality || "friendly";
      const currency = widgetSettings2?.currency || "INR";
      const customInstructions = widgetSettings2?.customInstructions || "";
      const currencySymbols = {
        "INR": "\u20B9",
        "USD": "$",
        "AED": "\u062F.\u0625",
        "EUR": "\u20AC",
        "GBP": "\xA3",
        "AUD": "A$",
        "CAD": "C$",
        "CHF": "CHF",
        "CNY": "\xA5",
        "JPY": "\xA5",
        "KRW": "\u20A9",
        "SGD": "S$",
        "HKD": "HK$",
        "NZD": "NZ$",
        "SEK": "kr",
        "NOK": "kr",
        "DKK": "kr",
        "PLN": "z\u0142",
        "BRL": "R$",
        "MXN": "$",
        "ZAR": "R",
        "TRY": "\u20BA",
        "RUB": "\u20BD"
      };
      const currencySymbol = currencySymbols[currency] || "$";
      const businessAccount = await storage.getBusinessAccount(user.businessAccountId);
      const companyDescription = businessAccount?.description || "";
      const openaiApiKey = await storage.getBusinessAccountOpenAIKey(user.businessAccountId);
      const response = await chatService.processMessage(message, {
        userId: user.id,
        businessAccountId: user.businessAccountId,
        personality,
        companyDescription,
        openaiApiKey,
        currency,
        currencySymbol,
        customInstructions
      });
      res.json({
        success: true,
        response
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Failed to process message"
      });
    }
  });
  app2.get("/api/chat/status", requireAuth, async (req, res) => {
    try {
      const user = req.user;
      if (!user || !user.businessAccountId) {
        return res.status(401).json({ error: "Not authenticated" });
      }
      const businessAccount = await storage.getBusinessAccount(user.businessAccountId);
      const hasApiKey = !!businessAccount?.openaiApiKey;
      res.json({
        connected: true,
        status: hasApiKey ? "online" : "offline"
      });
    } catch (error) {
      console.error("[Chat Status] Error:", error);
      res.json({
        connected: true,
        status: "offline"
      });
    }
  });
  app2.post("/api/ai/refine-instruction", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { instruction } = req.body;
      const businessAccountId = req.user?.businessAccountId;
      if (!instruction || typeof instruction !== "string") {
        return res.status(400).json({ error: "Instruction text is required" });
      }
      if (!businessAccountId) {
        return res.status(403).json({ error: "Business account required" });
      }
      const openaiApiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      if (!openaiApiKey) {
        return res.status(400).json({ error: "OpenAI API key not configured" });
      }
      const openai = new OpenAI8({ apiKey: openaiApiKey });
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are an AI assistant that helps refine and improve custom instructions for an AI chatbot. 

Your job is to take user-written instructions and make them:
1. Clear and specific
2. Actionable and easy to follow
3. Well-structured and grammatically correct
4. Professional but friendly in tone
5. Focused on one specific behavior/rule

Rules:
- Keep the core intent of the original instruction
- Remove vague language and make it concrete
- Use imperative voice (e.g., "Always ask for..." instead of "You should ask for...")
- Keep it concise (1-3 sentences max)
- Don't add features or requirements not mentioned in the original

Return ONLY the refined instruction, nothing else.`
          },
          {
            role: "user",
            content: `Refine this instruction:

${instruction}`
          }
        ],
        temperature: 0.7,
        max_tokens: 200
      });
      const refinedInstruction = response.choices[0].message.content?.trim() || instruction;
      res.json({
        success: true,
        original: instruction,
        refined: refinedInstruction
      });
    } catch (error) {
      console.error("[AI Refine] Error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Failed to refine instruction"
      });
    }
  });
  app2.post("/api/chat/reset", requireAuth, async (req, res) => {
    try {
      const userId = req.user?.id;
      const businessAccountId = req.user?.businessAccountId;
      if (!userId || !businessAccountId) {
        return res.status(401).json({ error: "Not authenticated" });
      }
      chatService.clearConversation(userId, businessAccountId);
      const { journeyService: journeyService2 } = await Promise.resolve().then(() => (init_journeyService(), journeyService_exports));
      await journeyService2.resetJourney(userId, businessAccountId);
      console.log(`[Chat] Memory, conversation, and journey session reset for user ${userId}`);
      res.json({ success: true, message: "Memory cleared" });
    } catch (error) {
      console.error("Memory reset error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  const getRandomIntroMessage = () => {
    const introMessages = [
      "Hey there! I'm Chroney, your AI assistant. I can help with products, FAQs, and more. What brings you here today?",
      "What's up! Chroney here. I know everything about our products and can answer your questions. How can I help?",
      "Yo! I'm Chroney, your friendly AI sidekick. Need product info? Have questions? Just ask!",
      "Sup, human? Chroney reporting for duty. Tell me what you need\u2014products, FAQs, or just browsing\u2014I'm here to help!",
      "Hey hey! Chroney here. Think of me as your personal shopping assistant. What can I help you discover today?"
    ];
    return introMessages[Math.floor(Math.random() * introMessages.length)];
  };
  app2.get("/api/chat/intro", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      let settings = await storage.getWidgetSettings(businessAccountId);
      if (!settings) {
        settings = await storage.upsertWidgetSettings(businessAccountId, {});
      }
      if (settings.welcomeMessageType === "custom") {
        console.log(`[Intro API] Using custom welcome message`);
        return res.json({ intro: settings.welcomeMessage });
      }
      const intro = getRandomIntroMessage();
      console.log(`[Intro API] Using rotating intro message: ${intro.substring(0, 50)}...`);
      res.json({ intro });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/chat/stream", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }
      const user = req.user;
      if (!user.businessAccountId) {
        return res.status(403).json({ error: "Business account required" });
      }
      const widgetSettings2 = await storage.getWidgetSettings(user.businessAccountId);
      const personality = widgetSettings2?.personality || "friendly";
      const currency = widgetSettings2?.currency || "INR";
      const customInstructions = widgetSettings2?.customInstructions || "";
      const currencySymbols = {
        "INR": "\u20B9",
        "USD": "$",
        "AED": "\u062F.\u0625",
        "EUR": "\u20AC",
        "GBP": "\xA3",
        "AUD": "A$",
        "CAD": "C$",
        "CHF": "CHF",
        "CNY": "\xA5",
        "JPY": "\xA5",
        "KRW": "\u20A9",
        "SGD": "S$",
        "HKD": "HK$",
        "NZD": "NZ$",
        "SEK": "kr",
        "NOK": "kr",
        "DKK": "kr",
        "PLN": "z\u0142",
        "BRL": "R$",
        "MXN": "$",
        "ZAR": "R",
        "TRY": "\u20BA",
        "RUB": "\u20BD"
      };
      const currencySymbol = currencySymbols[currency] || "$";
      const businessAccount = await storage.getBusinessAccount(user.businessAccountId);
      const companyDescription = businessAccount?.description || "";
      const openaiApiKey = await storage.getBusinessAccountOpenAIKey(user.businessAccountId);
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      for await (const chunk of chatService.streamMessage(message, {
        userId: user.id,
        businessAccountId: user.businessAccountId,
        personality,
        companyDescription,
        openaiApiKey,
        currency,
        currencySymbol,
        customInstructions,
        customerName: "You"
      })) {
        res.write(`data: ${JSON.stringify(chunk)}

`);
      }
      res.end();
    } catch (error) {
      console.error("Chat streaming error:", error);
      res.write(`data: ${JSON.stringify({ type: "error", data: error.message })}

`);
      res.end();
    }
  });
  app2.post("/api/business-accounts", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { name, website, username } = req.body;
      if (!name) {
        return res.status(400).json({ error: "Business name required" });
      }
      if (!website) {
        return res.status(400).json({ error: "Website URL required" });
      }
      if (!username) {
        return res.status(400).json({ error: "Username required" });
      }
      try {
        new URL(website);
      } catch {
        return res.status(400).json({ error: "Invalid website URL format" });
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(username)) {
        return res.status(400).json({ error: "Username must be a valid email address" });
      }
      const businessAccount = await storage.createBusinessAccount({ name, website, status: "active" });
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";
      const password = Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
      const passwordHash = await hashPassword(password);
      const tempPasswordExpiry = /* @__PURE__ */ new Date();
      tempPasswordExpiry.setDate(tempPasswordExpiry.getDate() + 30);
      const user = await storage.createUserWithTempPassword({
        username,
        passwordHash,
        tempPassword: password,
        tempPasswordExpiry,
        mustChangePassword: "true",
        role: "business_user",
        businessAccountId: businessAccount.id
      });
      res.json({
        businessAccount,
        user,
        credentials: {
          username: user.username,
          tempPassword: password
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/business-accounts", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const accounts = await storage.getAllBusinessAccounts();
      const { toBusinessAccountDto: toBusinessAccountDto2 } = await Promise.resolve().then(() => (init_businessAccount(), businessAccount_exports));
      const dtos = accounts.map(toBusinessAccountDto2);
      res.json(dtos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.put("/api/business-accounts/:id", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const { name, website } = req.body;
      if (!name) {
        return res.status(400).json({ error: "Business name required" });
      }
      if (!website) {
        return res.status(400).json({ error: "Website URL required" });
      }
      try {
        new URL(website);
      } catch {
        return res.status(400).json({ error: "Invalid website URL format" });
      }
      const businessAccount = await storage.updateBusinessAccount(id, { name, website });
      const { toBusinessAccountDto: toBusinessAccountDto2 } = await Promise.resolve().then(() => (init_businessAccount(), businessAccount_exports));
      res.json(toBusinessAccountDto2(businessAccount));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/business-accounts/:id/status", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      if (!status || status !== "active" && status !== "suspended") {
        return res.status(400).json({ error: "Status must be 'active' or 'suspended'" });
      }
      const businessAccount = await storage.updateBusinessAccountStatus(id, status);
      const { toBusinessAccountDto: toBusinessAccountDto2 } = await Promise.resolve().then(() => (init_businessAccount(), businessAccount_exports));
      res.json(toBusinessAccountDto2(businessAccount));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/business-accounts/:id/features", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const { shopifyEnabled, appointmentsEnabled, voiceModeEnabled } = req.body;
      const updates = {};
      if (shopifyEnabled !== void 0) {
        if (typeof shopifyEnabled !== "boolean") {
          return res.status(400).json({ error: "shopifyEnabled must be a boolean" });
        }
        updates.shopifyEnabled = shopifyEnabled ? "true" : "false";
      }
      if (appointmentsEnabled !== void 0) {
        if (typeof appointmentsEnabled !== "boolean") {
          return res.status(400).json({ error: "appointmentsEnabled must be a boolean" });
        }
        updates.appointmentsEnabled = appointmentsEnabled ? "true" : "false";
      }
      if (voiceModeEnabled !== void 0) {
        if (typeof voiceModeEnabled !== "boolean") {
          return res.status(400).json({ error: "voiceModeEnabled must be a boolean" });
        }
        updates.voiceModeEnabled = voiceModeEnabled ? "true" : "false";
      }
      if (Object.keys(updates).length === 0) {
        return res.status(400).json({ error: "No valid feature settings provided" });
      }
      const businessAccount = await storage.updateBusinessAccountFeatures(id, updates);
      const { toBusinessAccountDto: toBusinessAccountDto2 } = await Promise.resolve().then(() => (init_businessAccount(), businessAccount_exports));
      res.json(toBusinessAccountDto2(businessAccount));
    } catch (error) {
      if (error.message === "Business account not found") {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/business-accounts/:id/view-password", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const businessAccountId = req.params.id;
      const user = await storage.getUserByBusinessAccountId(businessAccountId);
      if (!user) {
        return res.status(404).json({ error: "User not found for this business account" });
      }
      res.json({
        username: user.username,
        tempPassword: user.tempPassword
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/business-accounts/:id/reset-password", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const businessAccountId = req.params.id;
      const user = await storage.getUserByBusinessAccountId(businessAccountId);
      if (!user) {
        return res.status(404).json({ error: "User not found for this business account" });
      }
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";
      const password = Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
      const passwordHash = await hashPassword(password);
      const tempPasswordExpiry = /* @__PURE__ */ new Date();
      tempPasswordExpiry.setDate(tempPasswordExpiry.getDate() + 30);
      await storage.resetUserPassword(user.id, passwordHash, password, tempPasswordExpiry);
      res.json({
        username: user.username,
        tempPassword: password
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/business-accounts/:id/api-settings", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const { openaiApiKey, currency } = req.body;
      const businessAccount = await storage.getBusinessAccount(id);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      if (openaiApiKey !== void 0) {
        if (openaiApiKey && typeof openaiApiKey !== "string") {
          return res.status(400).json({ error: "OpenAI API key must be a string" });
        }
        await storage.updateBusinessAccountOpenAIKey(id, openaiApiKey || null);
      }
      if (currency !== void 0) {
        if (typeof currency !== "string") {
          return res.status(400).json({ error: "Currency must be a string" });
        }
        if (currency && !/^[A-Z]{3}$/.test(currency)) {
          return res.status(400).json({ error: "Currency must be a valid 3-letter ISO code (e.g., USD, EUR)" });
        }
        await storage.upsertWidgetSettings(id, { currency });
      }
      const updated = await storage.getBusinessAccount(id);
      const widgetSettings2 = await storage.getWidgetSettings(id);
      res.json({
        businessAccountId: updated.id,
        openaiApiKey: updated.openaiApiKey ? `sk-...${updated.openaiApiKey.slice(-4)}` : null,
        currency: widgetSettings2?.currency || "USD"
      });
    } catch (error) {
      console.error("[SuperAdmin API Settings] Error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/business-accounts/:id/api-settings", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const businessAccount = await storage.getBusinessAccount(id);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      const widgetSettings2 = await storage.getWidgetSettings(id);
      res.json({
        businessAccountId: businessAccount.id,
        businessName: businessAccount.name,
        openaiApiKey: businessAccount.openaiApiKey ? `sk-...${businessAccount.openaiApiKey.slice(-4)}` : null,
        hasOpenAIKey: !!businessAccount.openaiApiKey,
        currency: widgetSettings2?.currency || "USD"
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/account-groups/linked", requireAuth, async (req, res) => {
    try {
      const user = req.user;
      const originalUser = await storage.getUser(user.id);
      const originalAccountId = originalUser?.businessAccountId;
      if (!originalAccountId) {
        return res.status(400).json({ error: "No business account associated with user" });
      }
      const linkedAccounts = await storage.getLinkedAccounts(originalAccountId);
      const currentActiveId = user.businessAccountId;
      if (linkedAccounts.length === 0) {
        const currentAccount = await storage.getBusinessAccount(originalAccountId);
        return res.json({
          hasLinkedAccounts: false,
          currentAccountId: currentActiveId,
          accounts: currentAccount ? [{
            businessAccountId: currentAccount.id,
            businessName: currentAccount.name,
            isPrimary: true,
            isCurrent: true
          }] : []
        });
      }
      const accounts = linkedAccounts.map((la) => ({
        businessAccountId: la.businessAccount.id,
        businessName: la.businessAccount.name,
        isPrimary: la.isPrimary === "true",
        isCurrent: la.businessAccountId === currentActiveId
      }));
      res.json({
        hasLinkedAccounts: true,
        currentAccountId: currentActiveId,
        accounts
      });
    } catch (error) {
      console.error("[Account Linking] Error getting linked accounts:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/account-groups/switch", requireAuth, async (req, res) => {
    try {
      const user = req.user;
      const sessionToken = req.sessionToken;
      const { targetAccountId } = req.body;
      if (!user.businessAccountId) {
        return res.status(400).json({ error: "No business account associated with user" });
      }
      if (!targetAccountId) {
        return res.status(400).json({ error: "Target account ID is required" });
      }
      const originalUser = await storage.getUser(user.id);
      const originalAccountId = originalUser?.businessAccountId;
      if (!originalAccountId) {
        return res.status(400).json({ error: "No business account associated with user" });
      }
      const linkedAccounts = await storage.getLinkedAccounts(originalAccountId);
      const targetLinked = linkedAccounts.find((la) => la.businessAccountId === targetAccountId);
      if (!targetLinked) {
        return res.status(403).json({ error: "Cannot switch to an account that is not linked" });
      }
      const targetAccount = targetLinked.businessAccount;
      if (targetAccount.status !== "active") {
        return res.status(403).json({ error: "Cannot switch to a suspended account" });
      }
      await updateSessionActiveAccount(sessionToken, targetAccountId);
      res.json({
        success: true,
        newAccountId: targetAccountId,
        businessName: targetAccount.name
      });
    } catch (error) {
      console.error("[Account Linking] Error switching accounts:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/super-admin/account-groups", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { name, primaryAccountId, memberAccountIds } = req.body;
      const userId = req.user.id;
      if (!name) {
        return res.status(400).json({ error: "Group name is required" });
      }
      if (!primaryAccountId) {
        return res.status(400).json({ error: "Primary account ID is required" });
      }
      const primaryAccount = await storage.getBusinessAccount(primaryAccountId);
      if (!primaryAccount) {
        return res.status(404).json({ error: "Primary account not found" });
      }
      const ownerUser = await storage.getUserByBusinessAccountId(primaryAccountId);
      if (!ownerUser) {
        return res.status(400).json({ error: "No user found for primary account" });
      }
      const alreadyLinked = await storage.isAccountLinked(primaryAccountId);
      if (alreadyLinked) {
        return res.status(400).json({ error: "Primary account is already part of an account group" });
      }
      for (const accountId of memberAccountIds || []) {
        const linked = await storage.isAccountLinked(accountId);
        if (linked) {
          const account = await storage.getBusinessAccount(accountId);
          return res.status(400).json({ error: `Account "${account?.name || accountId}" is already linked to another group` });
        }
      }
      const group = await storage.createAccountGroup({
        name,
        ownerUserId: ownerUser.id
      });
      await storage.addAccountToGroup({
        groupId: group.id,
        businessAccountId: primaryAccountId,
        isPrimary: "true"
      });
      for (const accountId of memberAccountIds || []) {
        const account = await storage.getBusinessAccount(accountId);
        if (account) {
          await storage.addAccountToGroup({
            groupId: group.id,
            businessAccountId: accountId,
            isPrimary: "false"
          });
        }
      }
      const members = await storage.getGroupMembers(group.id);
      res.status(201).json({
        id: group.id,
        name: group.name,
        ownerUserId: group.ownerUserId,
        members: members.map((m) => ({
          businessAccountId: m.businessAccountId,
          businessName: m.businessAccount.name,
          isPrimary: m.isPrimary === "true"
        }))
      });
    } catch (error) {
      console.error("[SuperAdmin Account Groups] Error creating group:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/super-admin/account-groups", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const allMembers = await db.select().from(accountGroupMembers);
      const groupIds = [...new Set(allMembers.map((m) => m.groupId))];
      const groups = [];
      for (const groupId of groupIds) {
        const group = await storage.getAccountGroup(groupId);
        if (group) {
          const members = await storage.getGroupMembers(groupId);
          groups.push({
            id: group.id,
            name: group.name,
            ownerUserId: group.ownerUserId,
            createdAt: group.createdAt,
            members: members.map((m) => ({
              businessAccountId: m.businessAccountId,
              businessName: m.businessAccount.name,
              isPrimary: m.isPrimary === "true"
            }))
          });
        }
      }
      res.json(groups);
    } catch (error) {
      console.error("[SuperAdmin Account Groups] Error getting groups:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/super-admin/account-groups/:groupId/members", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { groupId } = req.params;
      const { businessAccountId } = req.body;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account ID is required" });
      }
      const group = await storage.getAccountGroup(groupId);
      if (!group) {
        return res.status(404).json({ error: "Account group not found" });
      }
      const account = await storage.getBusinessAccount(businessAccountId);
      if (!account) {
        return res.status(404).json({ error: "Business account not found" });
      }
      const alreadyLinked = await storage.isAccountLinked(businessAccountId);
      if (alreadyLinked) {
        return res.status(400).json({ error: "Account is already part of an account group" });
      }
      await storage.addAccountToGroup({
        groupId,
        businessAccountId,
        isPrimary: "false"
      });
      const members = await storage.getGroupMembers(groupId);
      res.json({
        id: group.id,
        name: group.name,
        members: members.map((m) => ({
          businessAccountId: m.businessAccountId,
          businessName: m.businessAccount.name,
          isPrimary: m.isPrimary === "true"
        }))
      });
    } catch (error) {
      console.error("[SuperAdmin Account Groups] Error adding member:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/super-admin/account-groups/:groupId/members/:accountId", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { groupId, accountId } = req.params;
      const group = await storage.getAccountGroup(groupId);
      if (!group) {
        return res.status(404).json({ error: "Account group not found" });
      }
      const members = await storage.getGroupMembers(groupId);
      const memberToRemove = members.find((m) => m.businessAccountId === accountId);
      if (!memberToRemove) {
        return res.status(404).json({ error: "Account is not a member of this group" });
      }
      if (memberToRemove.isPrimary === "true") {
        return res.status(400).json({ error: "Cannot remove primary account. Delete the group instead." });
      }
      await storage.removeAccountFromGroup(groupId, accountId);
      const updatedMembers = await storage.getGroupMembers(groupId);
      res.json({
        id: group.id,
        name: group.name,
        members: updatedMembers.map((m) => ({
          businessAccountId: m.businessAccountId,
          businessName: m.businessAccount.name,
          isPrimary: m.isPrimary === "true"
        }))
      });
    } catch (error) {
      console.error("[SuperAdmin Account Groups] Error removing member:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/super-admin/account-groups/:groupId", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { groupId } = req.params;
      const group = await storage.getAccountGroup(groupId);
      if (!group) {
        return res.status(404).json({ error: "Account group not found" });
      }
      await storage.deleteAccountGroup(groupId);
      res.json({ success: true, message: "Account group deleted successfully" });
    } catch (error) {
      console.error("[SuperAdmin Account Groups] Error deleting group:", error);
      res.status(500).json({ error: error.message });
    }
  });
  function generateDemoToken() {
    return randomBytes(32).toString("hex");
  }
  app2.post("/api/super-admin/demo-pages", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { businessAccountId, title, description, appearance, expiresAt } = req.body;
      const userId = req.user.id;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account ID is required" });
      }
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      const token = generateDemoToken();
      const demoPage = await storage.createDemoPage({
        businessAccountId,
        token,
        title: title || null,
        description: description || null,
        appearance: appearance || null,
        isActive: "true",
        expiresAt: expiresAt ? new Date(expiresAt) : null,
        createdBy: userId
      });
      res.status(201).json(demoPage);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/super-admin/demo-pages", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const demoPages2 = await storage.getAllDemoPages();
      res.json(demoPages2);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/super-admin/demo-pages/:id", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const demoPage = await storage.getDemoPage(id);
      if (!demoPage) {
        return res.status(404).json({ error: "Demo page not found" });
      }
      res.json(demoPage);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/super-admin/demo-pages/:id", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, appearance, isActive, expiresAt } = req.body;
      const existing = await storage.getDemoPage(id);
      if (!existing) {
        return res.status(404).json({ error: "Demo page not found" });
      }
      const updates = {};
      if (title !== void 0) updates.title = title;
      if (description !== void 0) updates.description = description;
      if (appearance !== void 0) updates.appearance = appearance;
      if (isActive !== void 0) {
        if (typeof isActive !== "boolean") {
          return res.status(400).json({ error: "isActive must be a boolean" });
        }
        updates.isActive = isActive ? "true" : "false";
      }
      if (expiresAt !== void 0) {
        updates.expiresAt = expiresAt ? new Date(expiresAt) : null;
      }
      const updated = await storage.updateDemoPage(id, updates);
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/super-admin/demo-pages/:id/regenerate-token", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const existing = await storage.getDemoPage(id);
      if (!existing) {
        return res.status(404).json({ error: "Demo page not found" });
      }
      const newToken = generateDemoToken();
      const updated = await storage.regenerateDemoPageToken(id, newToken);
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/super-admin/demo-pages/:id", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const existing = await storage.getDemoPage(id);
      if (!existing) {
        return res.status(404).json({ error: "Demo page not found" });
      }
      await storage.deleteDemoPage(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/demo/by-token/:token", async (req, res) => {
    try {
      const { token } = req.params;
      const demoPage = await storage.getDemoPageByToken(token);
      if (!demoPage) {
        return res.status(404).json({ error: "Demo page not found" });
      }
      if (demoPage.isActive !== "true") {
        return res.status(404).json({ error: "Demo page not found" });
      }
      if (demoPage.expiresAt && new Date(demoPage.expiresAt) < /* @__PURE__ */ new Date()) {
        return res.status(404).json({ error: "Demo page has expired" });
      }
      await storage.updateDemoPageLastViewed(token);
      const businessAccount = await storage.getBusinessAccount(demoPage.businessAccountId);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      const websiteAnalysis2 = await storage.getWebsiteAnalysis(demoPage.businessAccountId);
      const widgetSettings2 = await storage.getWidgetSettings(demoPage.businessAccountId);
      res.json({
        id: demoPage.id,
        title: demoPage.title || businessAccount.name,
        description: demoPage.description || businessAccount.description,
        appearance: demoPage.appearance ? JSON.parse(demoPage.appearance) : null,
        businessAccount: {
          id: businessAccount.id,
          name: businessAccount.name,
          website: businessAccount.website,
          description: businessAccount.description
        },
        websiteAnalysis: websiteAnalysis2 ? {
          analyzedContent: websiteAnalysis2.analyzedContent ? JSON.parse(websiteAnalysis2.analyzedContent) : null
        } : null,
        widgetSettings: widgetSettings2 ? {
          chatColor: widgetSettings2.chatColor,
          chatColorEnd: widgetSettings2.chatColorEnd,
          widgetHeaderText: widgetSettings2.widgetHeaderText,
          buttonStyle: widgetSettings2.buttonStyle,
          buttonAnimation: widgetSettings2.buttonAnimation
        } : null
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/public-chat-link", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const link = await storage.getOrCreatePublicChatLink(businessAccountId);
      const baseUrl = "https://portal.aichroney.com";
      res.json({
        ...link,
        url: `${baseUrl}/public-chat/${link.token}`
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/public-chat-link/toggle", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const link = await storage.togglePublicChatLinkStatus(businessAccountId);
      const baseUrl = "https://portal.aichroney.com";
      res.json({
        ...link,
        url: `${baseUrl}/public-chat/${link.token}`
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/public-chat-link/regenerate", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const newToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      const link = await storage.regeneratePublicChatLinkToken(businessAccountId, newToken);
      const baseUrl = "https://portal.aichroney.com";
      res.json({
        ...link,
        url: `${baseUrl}/public-chat/${link.token}`
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/public-chat-link/password", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { password } = req.body;
      const updatedLink = await storage.updatePublicChatLinkPassword(businessAccountId, password || null);
      const baseUrl = "https://portal.aichroney.com";
      res.json({
        ...updatedLink,
        url: `${baseUrl}/public-chat/${updatedLink.token}`
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/public-chat/:token/verify-password", async (req, res) => {
    try {
      const { token } = req.params;
      const { password } = req.body;
      const link = await storage.getPublicChatLinkByToken(token);
      if (!link || link.isActive !== "true") {
        return res.status(404).json({ error: "Chat link not found or disabled", verified: false });
      }
      if (!link.password) {
        res.cookie(`public_chat_verified_${token}`, "true", {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          signed: true,
          maxAge: 24 * 60 * 60 * 1e3
          // 24 hours
        });
        return res.json({ verified: true });
      }
      if (password === link.password) {
        res.cookie(`public_chat_verified_${token}`, "true", {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          signed: true,
          maxAge: 24 * 60 * 60 * 1e3
          // 24 hours
        });
        return res.json({ verified: true });
      }
      return res.status(401).json({ verified: false, error: "Incorrect password" });
    } catch (error) {
      res.status(500).json({ error: error.message, verified: false });
    }
  });
  app2.get("/api/journeys", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const journeys = await storage.getAllJourneys(businessAccountId);
      res.json(journeys);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/journeys/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { id } = req.params;
      const journey = await storage.getJourney(id, businessAccountId);
      if (!journey) {
        return res.status(404).json({ error: "Journey not found" });
      }
      const steps = await storage.getJourneySteps(id);
      res.json({ ...journey, steps });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/journeys/parse-script", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { script } = req.body;
      if (!script || typeof script !== "string" || script.trim().length === 0) {
        return res.status(400).json({ error: "Script is required" });
      }
      const openaiApiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      if (!openaiApiKey) {
        return res.status(400).json({ error: "OpenAI API key not configured" });
      }
      const openai = new OpenAI8({ apiKey: openaiApiKey });
      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are an expert at analyzing conversation scripts and extracting structured data for chatbot training.

Analyze the provided conversation script and extract:
1. Journey name - a clear, concise name for this conversation flow
2. Description - what this journey accomplishes
3. Steps - each question in the conversation flow with:
   - questionText: the question to ask
   - isRequired: whether it's required (default true)
   - toolTrigger: if it should trigger a tool like "capture_lead", "book_appointment", "get_products", or null
4. Trigger keywords - words/phrases that should auto-start this journey
5. Conversational guidelines - the tone, acknowledgment patterns, and style guide for the AI to follow during this journey

Return a JSON object with this exact structure:
{
  "journeyName": "string",
  "description": "string", 
  "steps": [
    {
      "questionText": "string",
      "isRequired": true,
      "toolTrigger": "capture_lead" | "book_appointment" | "get_products" | null
    }
  ],
  "triggerKeywords": ["keyword1", "keyword2"],
  "conversationalGuidelines": "string - detailed instructions for AI tone and behavior"
}

Important:
- Extract acknowledgment patterns (like "Okay!", "Alright!", "Got it!") into conversational guidelines
- Identify where lead capture should happen (typically when asking for contact info)
- Keep questions concise and natural
- Preserve the conversational flow and sequence`
          },
          {
            role: "user",
            content: `Analyze this conversation script:

${script}`
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.3
      });
      const parsed = JSON.parse(completion.choices[0].message.content || "{}");
      if (!parsed.journeyName || typeof parsed.journeyName !== "string") {
        return res.status(400).json({
          error: "Invalid script analysis: Journey name is missing or invalid. Please provide a clearer conversation script."
        });
      }
      if (!parsed.description || typeof parsed.description !== "string") {
        return res.status(400).json({
          error: "Invalid script analysis: Description is missing or invalid. Please provide more context in your script."
        });
      }
      if (!Array.isArray(parsed.steps) || parsed.steps.length === 0) {
        return res.status(400).json({
          error: "Invalid script analysis: No conversation steps found. Please ensure your script contains clear questions."
        });
      }
      for (let i = 0; i < parsed.steps.length; i++) {
        const step = parsed.steps[i];
        if (!step.questionText || typeof step.questionText !== "string") {
          return res.status(400).json({
            error: `Invalid script analysis: Step ${i + 1} is missing a question. Please review your script.`
          });
        }
        if (typeof step.isRequired !== "boolean") {
          step.isRequired = true;
        }
        if (step.toolTrigger && !["capture_lead", "book_appointment", "get_products"].includes(step.toolTrigger)) {
          step.toolTrigger = null;
        }
      }
      if (!Array.isArray(parsed.triggerKeywords)) {
        parsed.triggerKeywords = [];
      }
      if (typeof parsed.conversationalGuidelines !== "string") {
        parsed.conversationalGuidelines = "";
      }
      res.json(parsed);
    } catch (error) {
      console.error("[Script Parser] Error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/journeys", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      console.log("[Journey Create] Request body:", JSON.stringify(req.body, null, 2));
      const validatedJourney = insertConversationJourneySchema.parse(req.body);
      console.log("[Journey Create] Validation successful");
      const journey = await storage.createJourney({
        ...validatedJourney,
        businessAccountId
      });
      res.json(journey);
    } catch (error) {
      if (error.name === "ZodError") {
        console.error("[Journey Create] Validation error:", JSON.stringify(error.errors, null, 2));
        return res.status(400).json({ error: "Invalid journey data", details: error.errors });
      }
      console.error("[Journey Create] Error:", error.message);
      res.status(500).json({ error: error.message });
    }
  });
  app2.put("/api/journeys/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { id } = req.params;
      const journey = await storage.updateJourney(id, businessAccountId, req.body);
      res.json(journey);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/journeys/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { id } = req.params;
      await storage.deleteJourney(id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/journeys/:journeyId/steps", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { journeyId } = req.params;
      const journey = await storage.getJourney(journeyId, businessAccountId);
      if (!journey) {
        return res.status(404).json({ error: "Journey not found" });
      }
      console.log("[Step Create] Request body:", JSON.stringify(req.body, null, 2));
      const validatedStep = insertJourneyStepSchema.parse(req.body);
      console.log("[Step Create] Validation successful");
      const step = await storage.createJourneyStep({
        ...validatedStep,
        journeyId
      });
      res.json(step);
    } catch (error) {
      if (error.name === "ZodError") {
        console.error("[Step Create] Validation error:", JSON.stringify(error.errors, null, 2));
        return res.status(400).json({ error: "Invalid step data", details: error.errors });
      }
      console.error("[Step Create] Error:", error.message);
      res.status(500).json({ error: error.message });
    }
  });
  app2.put("/api/journeys/:journeyId/steps/:stepId", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { journeyId, stepId } = req.params;
      const journey = await storage.getJourney(journeyId, businessAccountId);
      if (!journey) {
        return res.status(404).json({ error: "Journey not found" });
      }
      console.log("[Step Update] Request body:", JSON.stringify(req.body, null, 2));
      const step = await storage.updateJourneyStep(stepId, journeyId, req.body);
      console.log("[Step Update] Updated step branchingCondition:", step.branchingCondition);
      res.json(step);
    } catch (error) {
      console.error("[Step Update] Error:", error.message);
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/journeys/:journeyId/steps/:stepId", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { journeyId, stepId } = req.params;
      const journey = await storage.getJourney(journeyId, businessAccountId);
      if (!journey) {
        return res.status(404).json({ error: "Journey not found" });
      }
      await storage.deleteJourneyStep(stepId, journeyId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/journeys/:journeyId/steps/reorder", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { journeyId } = req.params;
      const { stepOrders } = req.body;
      const journey = await storage.getJourney(journeyId, businessAccountId);
      if (!journey) {
        return res.status(404).json({ error: "Journey not found" });
      }
      await storage.reorderJourneySteps(journeyId, stepOrders);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/journeys/:journeyId/start", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { journeyId } = req.params;
      const journey = await storage.getJourney(journeyId, businessAccountId);
      if (!journey) {
        return res.status(404).json({ error: "Journey not found" });
      }
      const { journeyService: journeyService2 } = await Promise.resolve().then(() => (init_journeyService(), journeyService_exports));
      const state = await journeyService2.startJourney(user.id, businessAccountId, journeyId);
      if (!state) {
        return res.status(400).json({ error: "Failed to start journey" });
      }
      const firstStep = await journeyService2.getCurrentStep(user.id, businessAccountId);
      res.json({
        success: true,
        journeyId,
        firstQuestion: firstStep?.questionText || null
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/journeys/stop", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { journeyService: journeyService2 } = await Promise.resolve().then(() => (init_journeyService(), journeyService_exports));
      journeyService2.resetJourney(user.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/ai-suggestions", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { status } = req.query;
      const { aiSuggestions: aiSuggestions2 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      const { eq: eq5, and: and5, desc: desc3 } = await import("drizzle-orm");
      let conditions = [eq5(aiSuggestions2.businessAccountId, businessAccountId)];
      if (status && typeof status === "string") {
        conditions.push(eq5(aiSuggestions2.status, status));
      }
      const suggestions = await db.select().from(aiSuggestions2).where(and5(...conditions)).orderBy(desc3(aiSuggestions2.createdAt));
      res.json(suggestions);
    } catch (error) {
      console.error("[AI Suggestions] Error fetching suggestions:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/ai-suggestions/stats", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { aiSuggestions: aiSuggestions2 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      const { eq: eq5, and: and5, count: count2, sql: sql4 } = await import("drizzle-orm");
      const stats = await db.select({
        total: count2(),
        status: aiSuggestions2.status
      }).from(aiSuggestions2).where(eq5(aiSuggestions2.businessAccountId, businessAccountId)).groupBy(aiSuggestions2.status);
      const result = {
        pending: 0,
        accepted: 0,
        dismissed: 0
      };
      stats.forEach((stat) => {
        if (stat.status === "pending") result.pending = Number(stat.total);
        if (stat.status === "accepted") result.accepted = Number(stat.total);
        if (stat.status === "dismissed") result.dismissed = Number(stat.total);
      });
      res.json(result);
    } catch (error) {
      console.error("[AI Suggestions] Error fetching stats:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/ai-suggestions/analyze", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { daysBack = 7 } = req.body;
      const openaiApiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      if (!openaiApiKey) {
        return res.status(400).json({
          error: "OpenAI API key not configured. Please add your API key in Settings to enable AI analysis."
        });
      }
      console.log(`[AI Suggestions] Starting analysis for business: ${businessAccountId}`);
      const { aiSuggestions: aiSuggestionsSchema } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      const { eq: eq5, and: and5 } = await import("drizzle-orm");
      const deleteResult = await db.delete(aiSuggestionsSchema).where(and5(
        eq5(aiSuggestionsSchema.businessAccountId, businessAccountId),
        eq5(aiSuggestionsSchema.status, "pending")
      ));
      console.log(`[AI Suggestions] Deleted old pending suggestions for fresh analysis`);
      const analysisResult = await conversationAnalyzer.analyzeConversations(businessAccountId, daysBack);
      await conversationAnalyzer.saveSuggestions(businessAccountId, analysisResult);
      res.json({
        success: true,
        summary: {
          faqSuggestions: analysisResult.faqSuggestions.length,
          trainingSuggestions: analysisResult.trainingSuggestions.length,
          journeySuggestions: analysisResult.journeySuggestions.length,
          productSuggestions: analysisResult.productSuggestions.length
        }
      });
    } catch (error) {
      console.error("[AI Suggestions] Error during analysis:", error);
      const statusCode = error.message?.includes("API key") ? 400 : 500;
      res.status(statusCode).json({ error: error.message });
    }
  });
  app2.post("/api/ai-suggestions/:id/accept", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { id } = req.params;
      const { aiSuggestions: aiSuggestions2 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      const { eq: eq5, and: and5 } = await import("drizzle-orm");
      const [suggestion] = await db.select().from(aiSuggestions2).where(and5(
        eq5(aiSuggestions2.id, id),
        eq5(aiSuggestions2.businessAccountId, businessAccountId)
      )).limit(1);
      if (!suggestion) {
        return res.status(404).json({ error: "Suggestion not found" });
      }
      if (suggestion.status !== "pending") {
        return res.status(400).json({ error: "Suggestion already processed" });
      }
      let implementedId = null;
      if (suggestion.type === "faq") {
        const content = suggestion.suggestedContent;
        const faq = await storage.createFaq({
          businessAccountId,
          question: content.question,
          answer: content.answer
        });
        implementedId = faq.id;
        console.log("[AI Suggestions] Created FAQ:", faq.id);
      } else if (suggestion.type === "training") {
        const content = suggestion.suggestedContent;
        const widgetSettings2 = await storage.getWidgetSettings(businessAccountId);
        const currentInstructions = widgetSettings2?.customInstructions || "";
        let instructions = [];
        try {
          const parsed = JSON.parse(currentInstructions);
          if (Array.isArray(parsed)) {
            instructions = parsed;
          }
        } catch {
          if (currentInstructions.trim()) {
            instructions = [{ id: randomUUID(), text: currentInstructions }];
          }
        }
        instructions.push({
          id: randomUUID(),
          text: content.instruction
        });
        await storage.upsertWidgetSettings(businessAccountId, {
          customInstructions: JSON.stringify(instructions)
        });
        console.log("[AI Suggestions] Added training instruction");
      }
      await db.update(aiSuggestions2).set({
        status: "accepted",
        acceptedAt: /* @__PURE__ */ new Date(),
        acceptedBy: user.id,
        implementedId,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq5(aiSuggestions2.id, id));
      res.json({ success: true, implementedId });
    } catch (error) {
      console.error("[AI Suggestions] Error accepting suggestion:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/ai-suggestions/:id/dismiss", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { id } = req.params;
      const { reason } = req.body;
      const { aiSuggestions: aiSuggestions2 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      const { eq: eq5, and: and5 } = await import("drizzle-orm");
      const [suggestion] = await db.select().from(aiSuggestions2).where(and5(
        eq5(aiSuggestions2.id, id),
        eq5(aiSuggestions2.businessAccountId, businessAccountId)
      )).limit(1);
      if (!suggestion) {
        return res.status(404).json({ error: "Suggestion not found" });
      }
      await db.update(aiSuggestions2).set({
        status: "dismissed",
        dismissedAt: /* @__PURE__ */ new Date(),
        dismissedBy: user.id,
        dismissReason: reason || null,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq5(aiSuggestions2.id, id));
      res.json({ success: true });
    } catch (error) {
      console.error("[AI Suggestions] Error dismissing suggestion:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/leadsquared/test-connection", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      let { accessKey, secretKey, region, customHost, useExistingSecret } = req.body;
      if (useExistingSecret) {
        const settings = await storage.getWidgetSettings(businessAccountId);
        if (!settings || !settings.leadsquaredSecretKey) {
          return res.status(400).json({ error: "No saved credentials found" });
        }
        accessKey = settings.leadsquaredAccessKey;
        region = settings.leadsquaredRegion;
        customHost = settings.leadsquaredCustomHost;
        const { decrypt: decrypt2 } = await Promise.resolve().then(() => (init_encryptionService(), encryptionService_exports));
        secretKey = decrypt2(settings.leadsquaredSecretKey);
      }
      if (!accessKey || !secretKey || !region) {
        return res.status(400).json({ error: "Access key, secret key, and region are required" });
      }
      const { createLeadSquaredService: createLeadSquaredService2 } = await Promise.resolve().then(() => (init_leadsquaredService(), leadsquaredService_exports));
      const leadsquaredService = await createLeadSquaredService2({
        accessKey,
        secretKey,
        region,
        customHost
      });
      const result = await leadsquaredService.testConnection();
      if (result.success) {
        res.json({ success: true, message: result.message, userDetails: result.userDetails });
      } else {
        res.status(400).json({ success: false, error: result.message });
      }
    } catch (error) {
      console.error("[LeadSquared] Test connection error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/leadsquared/settings", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const settings = await storage.getWidgetSettings(businessAccountId);
      if (!settings) {
        return res.json({ enabled: false });
      }
      res.json({
        enabled: settings.leadsquaredEnabled === "true",
        accessKey: settings.leadsquaredAccessKey || null,
        secretKey: null,
        // Never return secret key to client
        region: settings.leadsquaredRegion || null,
        customHost: settings.leadsquaredCustomHost || null,
        hasCredentials: !!(settings.leadsquaredAccessKey && settings.leadsquaredSecretKey)
      });
    } catch (error) {
      console.error("[LeadSquared] Get settings error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/leadsquared/settings", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { accessKey, secretKey, region, customHost, enabled } = req.body;
      const existingSettings = await storage.getWidgetSettings(businessAccountId);
      const settingsUpdate = {
        leadsquaredAccessKey: accessKey || null,
        leadsquaredRegion: region || null,
        leadsquaredCustomHost: customHost || null,
        leadsquaredEnabled: enabled ? "true" : "false"
      };
      if (secretKey) {
        const { encrypt: encrypt2 } = await Promise.resolve().then(() => (init_encryptionService(), encryptionService_exports));
        settingsUpdate.leadsquaredSecretKey = encrypt2(secretKey);
      } else if (existingSettings?.leadsquaredSecretKey) {
        settingsUpdate.leadsquaredSecretKey = existingSettings.leadsquaredSecretKey;
      }
      if (enabled) {
        const hasAccessKey = accessKey || existingSettings?.leadsquaredAccessKey;
        const hasSecretKey = secretKey || existingSettings?.leadsquaredSecretKey;
        const hasRegion = region || existingSettings?.leadsquaredRegion;
        if (!hasAccessKey || !hasSecretKey || !hasRegion) {
          return res.status(400).json({
            error: "Access key, secret key, and region are required when enabling LeadSquared"
          });
        }
      }
      await storage.upsertWidgetSettings(businessAccountId, settingsUpdate);
      console.log("[LeadSquared] Settings updated for business:", businessAccountId);
      res.json({ success: true, message: "LeadSquared settings saved successfully" });
    } catch (error) {
      console.error("[LeadSquared] Save settings error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/leadsquared/sync-lead/:leadId", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const user = req.user;
      const businessAccountId = user.businessAccountId;
      const { leadId } = req.params;
      const settings = await storage.getWidgetSettings(businessAccountId);
      if (!settings || settings.leadsquaredEnabled !== "true") {
        return res.status(400).json({ error: "LeadSquared integration is not enabled" });
      }
      if (!settings.leadsquaredAccessKey || !settings.leadsquaredSecretKey || !settings.leadsquaredRegion) {
        return res.status(400).json({ error: "LeadSquared credentials not configured" });
      }
      const lead = await storage.getLead(leadId, businessAccountId);
      if (!lead) {
        return res.status(404).json({ error: "Lead not found" });
      }
      const { decrypt: decrypt2 } = await Promise.resolve().then(() => (init_encryptionService(), encryptionService_exports));
      const decryptedSecretKey = decrypt2(settings.leadsquaredSecretKey);
      const { createLeadSquaredService: createLeadSquaredService2 } = await Promise.resolve().then(() => (init_leadsquaredService(), leadsquaredService_exports));
      const leadsquaredService = await createLeadSquaredService2({
        accessKey: settings.leadsquaredAccessKey,
        secretKey: decryptedSecretKey,
        region: settings.leadsquaredRegion,
        customHost: settings.leadsquaredCustomHost || void 0
      });
      const nameParts = (lead.name || "").split(" ");
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";
      const result = await leadsquaredService.createLead({
        FirstName: firstName,
        LastName: lastName,
        EmailAddress: lead.email || void 0,
        Phone: lead.phone || void 0,
        Notes: lead.message || void 0,
        Source: "Hi Chroney Chatbot"
      });
      if (result.success) {
        await storage.updateLead(leadId, businessAccountId, {
          leadsquaredSyncStatus: "synced",
          leadsquaredSyncedAt: /* @__PURE__ */ new Date(),
          leadsquaredLeadId: result.leadId,
          leadsquaredSyncError: null
        });
        console.log("[LeadSquared] Lead synced successfully:", leadId, "\u2192", result.leadId);
        res.json({ success: true, message: result.message, leadsquaredLeadId: result.leadId });
      } else {
        await storage.updateLead(leadId, businessAccountId, {
          leadsquaredSyncStatus: "failed",
          leadsquaredSyncError: result.message
        });
        res.status(400).json({ success: false, error: result.message });
      }
    } catch (error) {
      console.error("[LeadSquared] Sync lead error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/public-chat/:token", async (req, res) => {
    try {
      const { token } = req.params;
      const link = await storage.getPublicChatLinkByToken(token);
      if (!link) {
        return res.status(404).json({ error: "Chat link not found" });
      }
      if (link.isActive !== "true") {
        return res.status(404).json({ error: "Chat link is disabled" });
      }
      await storage.updatePublicChatLinkAccess(token);
      const businessAccount = await storage.getBusinessAccount(link.businessAccountId);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      const websiteAnalysis2 = await storage.getWebsiteAnalysis(link.businessAccountId);
      const widgetSettings2 = await storage.getWidgetSettings(link.businessAccountId);
      res.json({
        businessAccount: {
          id: businessAccount.id,
          name: businessAccount.name,
          website: businessAccount.website,
          description: businessAccount.description
        },
        websiteAnalysis: websiteAnalysis2 ? {
          analyzedContent: websiteAnalysis2.analyzedContent ? JSON.parse(websiteAnalysis2.analyzedContent) : null
        } : null,
        widgetSettings: widgetSettings2 ? {
          chatColor: widgetSettings2.chatColor,
          chatColorEnd: widgetSettings2.chatColorEnd,
          widgetHeaderText: widgetSettings2.widgetHeaderText,
          currency: widgetSettings2.currency
        } : null,
        hasPassword: !!link.password
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/public-chat/:token/intro", async (req, res) => {
    try {
      const { token } = req.params;
      const link = await storage.getPublicChatLinkByToken(token);
      if (!link || link.isActive !== "true") {
        return res.status(404).json({ error: "Chat link not found or disabled" });
      }
      if (link.password) {
        const verificationCookie = req.signedCookies[`public_chat_verified_${token}`];
        if (verificationCookie !== "true") {
          return res.status(403).json({ error: "Password verification required" });
        }
      }
      const businessAccountId = link.businessAccountId;
      const intro = await generateIntroMessage(businessAccountId);
      res.json({ intro });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/public-chat/:token/message", async (req, res) => {
    try {
      const { token } = req.params;
      const { message } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }
      const link = await storage.getPublicChatLinkByToken(token);
      if (!link || link.isActive !== "true") {
        return res.status(404).json({ error: "Chat link not found or disabled" });
      }
      if (link.password) {
        const verificationCookie = req.signedCookies[`public_chat_verified_${token}`];
        if (verificationCookie !== "true") {
          return res.status(403).json({ error: "Password verification required" });
        }
      }
      const businessAccountId = link.businessAccountId;
      const publicUserId = `public_${token}`;
      const response = await processPublicChatMessage(message, businessAccountId, publicUserId);
      res.json(response);
    } catch (error) {
      console.error("[Public Chat] Error processing message:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/business-accounts/:id/users", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { username, password } = req.body;
      const businessAccountId = req.params.id;
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(username)) {
        return res.status(400).json({ error: "Username must be a valid email address" });
      }
      const passwordHash = await hashPassword(password);
      const tempPasswordExpiry = /* @__PURE__ */ new Date();
      tempPasswordExpiry.setDate(tempPasswordExpiry.getDate() + 30);
      const user = await storage.createUserWithTempPassword({
        username,
        passwordHash,
        tempPassword: password,
        tempPasswordExpiry,
        mustChangePassword: "true",
        role: "business_user",
        businessAccountId
      });
      res.json({
        id: user.id,
        username: user.username,
        role: user.role,
        businessAccountId: user.businessAccountId,
        credentials: {
          username,
          password
          // Return plaintext password only on creation
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/business-accounts/:id/users", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const users2 = await storage.getUsersByBusinessAccount(req.params.id);
      res.json(users2);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/users", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const allUsers = await storage.getAllUsers();
      res.json(allUsers);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/users/:id/credentials", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const isExpired = user.tempPasswordExpiry && new Date(user.tempPasswordExpiry) < /* @__PURE__ */ new Date();
      res.json({
        username: user.username,
        tempPassword: user.tempPassword,
        tempPasswordExpiry: user.tempPasswordExpiry,
        isExpired,
        hasCredentials: !!user.tempPassword
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/users/:id/reset-password", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const { password } = req.body;
      const userId = req.params.id;
      if (!password) {
        return res.status(400).json({ error: "Password required" });
      }
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const passwordHash = await hashPassword(password);
      const tempPasswordExpiry = /* @__PURE__ */ new Date();
      tempPasswordExpiry.setDate(tempPasswordExpiry.getDate() + 30);
      const updatedUser = await storage.resetUserPassword(userId, passwordHash, password, tempPasswordExpiry);
      res.json({
        success: true,
        credentials: {
          username: updatedUser.username,
          password
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/auth/change-password", requireAuth, async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      if (!newPassword) {
        return res.status(400).json({ error: "New password required" });
      }
      const user = await storage.getUser(req.user.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      if (user.mustChangePassword !== "true" && currentPassword) {
        if (!await verifyPassword(currentPassword, user.passwordHash)) {
          return res.status(401).json({ error: "Current password is incorrect" });
        }
      }
      const passwordHash = await hashPassword(newPassword);
      await storage.updateUserPassword(user.id, passwordHash);
      await storage.clearTempPassword(user.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/auth/forgot-password", async (req, res) => {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ error: "Email is required" });
      }
      const user = await storage.getUserByUsername(email);
      if (!user) {
        return res.json({
          success: true,
          message: "If an account exists with this email, a password reset link has been sent"
        });
      }
      const resetToken = randomUUID();
      const expiresAt = /* @__PURE__ */ new Date();
      expiresAt.setHours(expiresAt.getHours() + 1);
      await storage.createPasswordResetToken({
        userId: user.id,
        token: resetToken,
        expiresAt
      });
      console.log(`[Password Reset] Token generated for ${user.username}: ${resetToken}`);
      console.log(`[Password Reset] Reset link: ${process.env.REPLIT_DEV_DOMAIN || "localhost:5000"}/reset-password?token=${resetToken}`);
      res.json({
        success: true,
        message: "If an account exists with this email, a password reset link has been sent"
      });
    } catch (error) {
      console.error("Forgot password error:", error);
      res.status(500).json({ error: "An error occurred. Please try again later." });
    }
  });
  app2.post("/api/auth/reset-password", async (req, res) => {
    try {
      const { token, newPassword } = req.body;
      if (!token || !newPassword) {
        return res.status(400).json({ error: "Token and new password are required" });
      }
      if (newPassword.length < 8) {
        return res.status(400).json({ error: "Password must be at least 8 characters long" });
      }
      const resetToken = await storage.getPasswordResetToken(token);
      if (!resetToken) {
        return res.status(400).json({ error: "Invalid or expired reset link" });
      }
      if (/* @__PURE__ */ new Date() > new Date(resetToken.expiresAt)) {
        return res.status(400).json({ error: "Reset link has expired. Please request a new one" });
      }
      if (resetToken.usedAt) {
        return res.status(400).json({ error: "This reset link has already been used" });
      }
      const passwordHash = await hashPassword(newPassword);
      await storage.updateUserPassword(resetToken.userId, passwordHash);
      await storage.clearTempPassword(resetToken.userId);
      await storage.markPasswordResetTokenAsUsed(token);
      res.json({ success: true, message: "Password reset successful. You can now log in with your new password" });
    } catch (error) {
      console.error("Reset password error:", error);
      res.status(500).json({ error: "An error occurred. Please try again later." });
    }
  });
  const portfolioDir = path2.join(process.cwd(), "Portfolio");
  if (!fs2.existsSync(portfolioDir)) {
    fs2.mkdirSync(portfolioDir, { recursive: true });
  }
  const multerStorage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, portfolioDir);
    },
    filename: (req, file, cb) => {
      const uniqueName = `${randomUUID()}${path2.extname(file.originalname)}`;
      cb(null, uniqueName);
    }
  });
  const upload = multer({
    storage: multerStorage,
    limits: {
      fileSize: 10 * 1024 * 1024
      // 10MB limit
    },
    fileFilter: (req, file, cb) => {
      const allowedMimes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"];
      if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error("Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed."));
      }
    }
  });
  const excelUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024
      // 10MB limit
    },
    fileFilter: (req, file, cb) => {
      const allowedMimes = [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        // .xlsx
        "application/vnd.ms-excel",
        // .xls
        "text/csv"
        // .csv
      ];
      const allowedExtensions = [".xlsx", ".xls", ".csv"];
      const fileExtension = path2.extname(file.originalname).toLowerCase();
      if (allowedMimes.includes(file.mimetype) || allowedExtensions.includes(fileExtension)) {
        cb(null, true);
      } else {
        cb(new Error("Invalid file type. Only Excel (.xlsx, .xls) and CSV (.csv) files are allowed."));
      }
    }
  });
  const trainingDocsDir = path2.join(process.cwd(), "uploads", "training-docs");
  if (!fs2.existsSync(trainingDocsDir)) {
    fs2.mkdirSync(trainingDocsDir, { recursive: true });
  }
  const pdfStorage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, trainingDocsDir);
    },
    filename: (req, file, cb) => {
      const uniqueName = `${randomUUID()}${path2.extname(file.originalname)}`;
      cb(null, uniqueName);
    }
  });
  const pdfUpload = multer({
    storage: pdfStorage,
    limits: {
      fileSize: 25 * 1024 * 1024
      // 25MB limit
    },
    fileFilter: (req, file, cb) => {
      const allowedMimes = ["application/pdf"];
      const allowedExtensions = [".pdf"];
      const fileExtension = path2.extname(file.originalname).toLowerCase();
      if (allowedMimes.includes(file.mimetype) || allowedExtensions.includes(fileExtension)) {
        cb(null, true);
      } else {
        cb(new Error("Invalid file type. Only PDF files are allowed."));
      }
    }
  });
  const avatarDir = path2.join(process.cwd(), "public", "avatars", "custom");
  if (!fs2.existsSync(avatarDir)) {
    fs2.mkdirSync(avatarDir, { recursive: true });
  }
  const avatarStorage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, avatarDir);
    },
    filename: (req, file, cb) => {
      const uniqueName = `avatar_${Date.now()}_${randomUUID()}${path2.extname(file.originalname)}`;
      cb(null, uniqueName);
    }
  });
  const avatarUpload = multer({
    storage: avatarStorage,
    limits: {
      fileSize: 5 * 1024 * 1024
      // 5MB limit
    },
    fileFilter: (req, file, cb) => {
      const allowedMimes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
      const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];
      const fileExtension = path2.extname(file.originalname).toLowerCase();
      if (allowedMimes.includes(file.mimetype) || allowedExtensions.includes(fileExtension)) {
        cb(null, true);
      } else {
        cb(new Error("Invalid file type. Only JPG, JPEG, PNG, and WebP images are allowed."));
      }
    }
  });
  app2.post("/api/upload-image", requireAuth, upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }
      const imageUrl = `/portfolio/${req.file.filename}`;
      res.json({ imageUrl });
    } catch (error) {
      console.error("Error uploading image:", error);
      res.status(500).json({ error: error.message || "Failed to upload image" });
    }
  });
  app2.delete("/api/delete-image", requireAuth, async (req, res) => {
    try {
      const { imageUrl } = req.body;
      if (!imageUrl) {
        return res.status(400).json({ error: "Image URL required" });
      }
      const filename = imageUrl.replace("/portfolio/", "");
      const sanitizedFilename = path2.basename(filename);
      if (sanitizedFilename.startsWith(".")) {
        return res.status(403).json({ error: "Access denied" });
      }
      const filepath = path2.join(portfolioDir, sanitizedFilename);
      const normalizedPath = path2.normalize(filepath);
      if (!normalizedPath.startsWith(portfolioDir)) {
        return res.status(403).json({ error: "Access denied" });
      }
      if (fs2.existsSync(normalizedPath)) {
        fs2.unlinkSync(normalizedPath);
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting image:", error);
      res.status(500).json({ error: error.message || "Failed to delete image" });
    }
  });
  app2.get("/portfolio/:filename", async (req, res) => {
    try {
      const filename = req.params.filename;
      const sanitizedFilename = path2.basename(filename);
      if (sanitizedFilename.startsWith(".")) {
        return res.status(403).json({ error: "Access denied" });
      }
      const filepath = path2.join(portfolioDir, sanitizedFilename);
      const normalizedPath = path2.normalize(filepath);
      if (!normalizedPath.startsWith(portfolioDir)) {
        return res.status(403).json({ error: "Access denied" });
      }
      if (!fs2.existsSync(normalizedPath)) {
        return res.status(404).json({ error: "Image not found" });
      }
      res.sendFile(normalizedPath, {
        headers: {
          "Cache-Control": "public, max-age=31536000"
          // Cache for 1 year
        }
      });
    } catch (error) {
      console.error("Error serving image:", error);
      res.status(500).json({ error: "Failed to serve image" });
    }
  });
  const invalidateCachedIntro = async (businessAccountId) => {
    try {
      await storage.upsertWidgetSettings(businessAccountId, { cachedIntro: null });
    } catch (error) {
      console.error("[Cache] Failed to invalidate cached intro:", error);
    }
  };
  app2.post("/api/products", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedData = insertProductSchema.parse({
        ...req.body,
        businessAccountId
      });
      const product = await storage.createProduct(validatedData);
      await invalidateCachedIntro(businessAccountId);
      res.json(product);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/products", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const products3 = await storage.getAllProducts(businessAccountId);
      res.json(products3);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/products/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const product = await storage.getProduct(req.params.id, businessAccountId);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/products/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const product = await storage.updateProduct(req.params.id, businessAccountId, req.body);
      await invalidateCachedIntro(businessAccountId);
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/products/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteProduct(req.params.id, businessAccountId);
      await invalidateCachedIntro(businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/categories", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedData = insertCategorySchema.parse({
        ...req.body,
        businessAccountId
      });
      const category = await storage.createCategory(validatedData);
      res.json(category);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/categories", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const categories2 = await storage.getAllCategories(businessAccountId);
      res.json(categories2);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/categories/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const category = await storage.updateCategory(req.params.id, businessAccountId, req.body);
      res.json(category);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/categories/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteCategory(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tags", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedData = insertTagSchema.parse({
        ...req.body,
        businessAccountId
      });
      const tag = await storage.createTag(validatedData);
      res.json(tag);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/tags", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const tags2 = await storage.getAllTags(businessAccountId);
      res.json(tags2);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/tags/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const tag = await storage.updateTag(req.params.id, businessAccountId, req.body);
      res.json(tag);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/tags/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteTag(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/products/:productId/categories", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { productId } = req.params;
      const { categoryId } = req.body;
      if (!categoryId) {
        return res.status(400).json({ error: "Category ID required" });
      }
      const assignment = await storage.assignProductToCategory(productId, categoryId);
      res.json(assignment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/products/:productId/categories", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { productId } = req.params;
      const categories2 = await storage.getProductCategories(productId);
      res.json(categories2);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/products/:productId/categories/:categoryId", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { productId, categoryId } = req.params;
      await storage.removeProductFromCategory(productId, categoryId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.put("/api/products/:productId/categories", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { productId } = req.params;
      const { categoryIds } = req.body;
      if (!Array.isArray(categoryIds)) {
        return res.status(400).json({ error: "categoryIds must be an array" });
      }
      const existingCategories = await storage.getProductCategories(productId);
      for (const category of existingCategories) {
        await storage.removeProductFromCategory(productId, category.id);
      }
      for (const categoryId of categoryIds) {
        await storage.assignProductToCategory(productId, categoryId);
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/products/:productId/tags", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { productId } = req.params;
      const { tagId } = req.body;
      if (!tagId) {
        return res.status(400).json({ error: "Tag ID required" });
      }
      const assignment = await storage.assignProductToTag(productId, tagId);
      res.json(assignment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/products/:productId/tags", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { productId } = req.params;
      const tags2 = await storage.getProductTags(productId);
      res.json(tags2);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/products/:productId/tags/:tagId", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { productId, tagId } = req.params;
      await storage.removeProductFromTag(productId, tagId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.put("/api/products/:productId/tags", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { productId } = req.params;
      const { tagIds } = req.body;
      if (!Array.isArray(tagIds)) {
        return res.status(400).json({ error: "tagIds must be an array" });
      }
      const existingTags = await storage.getProductTags(productId);
      for (const tag of existingTags) {
        await storage.removeProductFromTag(productId, tag.id);
      }
      for (const tagId of tagIds) {
        await storage.assignProductToTag(productId, tagId);
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/product-relationships", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedData = insertProductRelationshipSchema.parse({
        ...req.body,
        businessAccountId
      });
      const relationship = await storage.createProductRelationship(validatedData);
      res.json(relationship);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/products/:productId/relationships", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { productId } = req.params;
      const { type } = req.query;
      const relationships = await storage.getProductRelationships(
        productId,
        businessAccountId,
        type
      );
      res.json(relationships);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/products/:productId/related", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { productId } = req.params;
      const relatedProducts = await storage.getRelatedProducts(productId, businessAccountId);
      res.json(relatedProducts);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/product-relationships/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const relationship = await storage.updateProductRelationship(
        req.params.id,
        businessAccountId,
        req.body
      );
      res.json(relationship);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/product-relationships/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteProductRelationship(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/faqs", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedData = insertFaqSchema.parse({
        ...req.body,
        businessAccountId
      });
      const faq = await storage.createFaq(validatedData);
      res.json(faq);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/faqs", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const faqs3 = await storage.getAllFaqs(businessAccountId);
      res.json(faqs3);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/faqs/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const faq = await storage.getFaq(req.params.id, businessAccountId);
      if (!faq) {
        return res.status(404).json({ error: "FAQ not found" });
      }
      res.json(faq);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/faqs/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const faq = await storage.updateFaq(req.params.id, businessAccountId, req.body);
      res.json(faq);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/faqs/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteFaq(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/faqs/bulk", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const { faqs: faqs3 } = req.body;
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      if (!faqs3 || !Array.isArray(faqs3) || faqs3.length === 0) {
        return res.status(400).json({ error: "FAQs array is required" });
      }
      const createdFaqs = [];
      for (const faq of faqs3) {
        const faqData = {
          ...faq,
          businessAccountId
        };
        const result = insertFaqSchema.safeParse(faqData);
        if (!result.success) {
          continue;
        }
        const created = await storage.createFaq(result.data);
        createdFaqs.push(created);
      }
      res.json({
        success: true,
        count: createdFaqs.length,
        faqs: createdFaqs
      });
    } catch (error) {
      console.error("Error bulk adding FAQs:", error);
      res.status(500).json({ error: error.message || "Failed to add FAQs" });
    }
  });
  app2.post("/api/training-documents", requireAuth, requireBusinessAccount, pdfUpload.single("file"), async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      const userId = req.user?.id;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      if (!userId) {
        return res.status(400).json({ error: "User not found" });
      }
      if (!req.file) {
        return res.status(400).json({ error: "PDF file is required" });
      }
      const documentData = insertTrainingDocumentSchema.parse({
        businessAccountId,
        filename: req.file.filename,
        originalFilename: req.file.originalname,
        fileSize: req.file.size.toString(),
        storageKey: req.file.path,
        uploadStatus: "pending",
        uploadedBy: userId
      });
      const document = await storage.createTrainingDocument(documentData);
      pdfProcessingService.processDocument(
        document.id,
        req.file.path,
        businessAccountId,
        req.file.originalname
      ).catch((error) => {
        console.error("Background PDF processing error:", error);
      });
      res.status(201).json(document);
    } catch (error) {
      console.error("Error uploading training document:", error);
      if (req.file?.path) {
        try {
          fs2.unlinkSync(req.file.path);
        } catch (unlinkError) {
          console.error("Error deleting uploaded file:", unlinkError);
        }
      }
      res.status(500).json({ error: error.message || "Failed to upload training document" });
    }
  });
  app2.get("/api/training-documents", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const documents = await storage.getTrainingDocuments(businessAccountId);
      res.json(documents);
    } catch (error) {
      console.error("Error fetching training documents:", error);
      res.status(500).json({ error: error.message || "Failed to fetch training documents" });
    }
  });
  app2.get("/api/training-documents/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const document = await storage.getTrainingDocument(req.params.id, businessAccountId);
      if (!document) {
        return res.status(404).json({ error: "Training document not found" });
      }
      res.json(document);
    } catch (error) {
      console.error("Error fetching training document:", error);
      res.status(500).json({ error: error.message || "Failed to fetch training document" });
    }
  });
  app2.delete("/api/training-documents/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const document = await storage.getTrainingDocument(req.params.id, businessAccountId);
      if (!document) {
        return res.status(404).json({ error: "Training document not found" });
      }
      if (document.storageKey) {
        try {
          fs2.unlinkSync(document.storageKey);
        } catch (fileError) {
          console.error("Error deleting file:", fileError);
        }
      }
      await storage.deleteTrainingDocument(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting training document:", error);
      res.status(500).json({ error: error.message || "Failed to delete training document" });
    }
  });
  app2.post("/api/training/analyze", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { instructions } = req.body;
      if (!Array.isArray(instructions)) {
        return res.status(400).json({ error: "Instructions array is required" });
      }
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      if (!businessAccount.openaiApiKey) {
        return res.status(400).json({ error: "OpenAI API key not configured for this account" });
      }
      const { InstructionAnalyzer: InstructionAnalyzer2 } = await Promise.resolve().then(() => (init_instructionAnalyzer(), instructionAnalyzer_exports));
      const analyzer = new InstructionAnalyzer2(businessAccount.openaiApiKey);
      const analysis = await analyzer.analyzeInstructions(instructions);
      const bestPracticeLibrary = analyzer.getBestPracticeLibrary();
      const existingPracticeIds = new Set(analysis.bestPractices.map((bp) => bp.id));
      const missingPractices = bestPracticeLibrary.filter((bp) => !existingPracticeIds.has(bp.id));
      if (missingPractices.length > 0) {
        analysis.bestPractices = [...analysis.bestPractices, ...missingPractices];
      }
      res.json(analysis);
    } catch (error) {
      console.error("Error analyzing instructions:", error);
      res.status(500).json({ error: error.message || "Failed to analyze instructions" });
    }
  });
  app2.post("/api/leads", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedData = insertLeadSchema.parse({
        ...req.body,
        businessAccountId
      });
      const lead = await storage.createLead(validatedData);
      (async () => {
        try {
          const settings = await storage.getWidgetSettings(businessAccountId);
          if (settings && settings.leadsquaredEnabled === "true" && settings.leadsquaredAccessKey && settings.leadsquaredSecretKey && settings.leadsquaredRegion) {
            console.log("[LeadSquared] Auto-syncing new lead:", lead.id);
            const { decrypt: decrypt2 } = await Promise.resolve().then(() => (init_encryptionService(), encryptionService_exports));
            const decryptedSecretKey = decrypt2(settings.leadsquaredSecretKey);
            const { createLeadSquaredService: createLeadSquaredService2 } = await Promise.resolve().then(() => (init_leadsquaredService(), leadsquaredService_exports));
            const leadsquaredService = await createLeadSquaredService2({
              accessKey: settings.leadsquaredAccessKey,
              secretKey: decryptedSecretKey,
              region: settings.leadsquaredRegion,
              customHost: settings.leadsquaredCustomHost || void 0
            });
            const nameParts = (lead.name || "").split(" ");
            const firstName = nameParts[0] || "";
            const lastName = nameParts.slice(1).join(" ") || "";
            const result = await leadsquaredService.createLead({
              FirstName: firstName,
              LastName: lastName,
              EmailAddress: lead.email || void 0,
              Phone: lead.phone || void 0,
              Notes: lead.message || void 0,
              Source: "Hi Chroney Chatbot"
            });
            if (result.success) {
              await storage.updateLead(lead.id, businessAccountId, {
                leadsquaredSyncStatus: "synced",
                leadsquaredSyncedAt: /* @__PURE__ */ new Date(),
                leadsquaredLeadId: result.leadId,
                leadsquaredSyncError: null
              });
              console.log("[LeadSquared] Auto-sync successful:", lead.id, "\u2192", result.leadId);
            } else {
              await storage.updateLead(lead.id, businessAccountId, {
                leadsquaredSyncStatus: "failed",
                leadsquaredSyncError: result.message
              });
              console.error("[LeadSquared] Auto-sync failed:", lead.id, result.message);
            }
          }
        } catch (error) {
          console.error("[LeadSquared] Auto-sync error:", error);
          try {
            await storage.updateLead(lead.id, businessAccountId, {
              leadsquaredSyncStatus: "failed",
              leadsquaredSyncError: error.message
            });
          } catch (updateError) {
            console.error("[LeadSquared] Failed to update lead status:", updateError);
          }
        }
      })();
      res.json(lead);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/leads/export", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { fromDate, toDate, search } = req.query;
      const result = await storage.getLeadsPaginated(
        businessAccountId,
        {
          fromDate,
          toDate,
          search
        },
        void 0,
        // No limit
        void 0
        // No offset
      );
      res.json({
        leads: result.leads,
        total: result.total
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/leads", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { fromDate, toDate, search, page = "1", limit = "20" } = req.query;
      const pageNum = Math.max(1, parseInt(page) || 1);
      const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 20));
      const offset = (pageNum - 1) * limitNum;
      const result = await storage.getLeadsPaginated(
        businessAccountId,
        {
          fromDate,
          toDate,
          search
        },
        limitNum,
        offset
      );
      res.json({
        leads: result.leads,
        total: result.total
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/leads/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const lead = await storage.getLead(req.params.id, businessAccountId);
      if (!lead) {
        return res.status(404).json({ error: "Lead not found" });
      }
      res.json(lead);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/leads/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteLead(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/question-bank", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const entry = await storage.createQuestionBankEntry({
        ...req.body,
        businessAccountId
      });
      res.json(entry);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/question-bank", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { status, category, search, page = "1", limit = "20" } = req.query;
      const filters = {};
      if (status) filters.status = status;
      if (category) filters.category = category;
      if (search) filters.search = search;
      const pageNum = parseInt(page);
      const limitNum = parseInt(limit);
      const offset = (pageNum - 1) * limitNum;
      const result = await storage.getAllQuestionBankEntries(businessAccountId, filters, limitNum, offset);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/question-bank/stats", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const stats = await storage.getQuestionBankStats(businessAccountId);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/question-bank/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const entry = await storage.getQuestionBankEntry(req.params.id, businessAccountId);
      if (!entry) {
        return res.status(404).json({ error: "Question bank entry not found" });
      }
      res.json(entry);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/question-bank/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const entry = await storage.updateQuestionBankEntry(req.params.id, businessAccountId, req.body);
      res.json(entry);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/question-bank/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteQuestionBankEntry(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedData = insertSupportTicketSchema.parse({
        ...req.body,
        businessAccountId,
        status: req.body.status || "open",
        priority: req.body.priority || "medium"
      });
      const ticket = await storage.createSupportTicket(validatedData);
      if (ticket.subject && ticket.description) {
        ticketIntelligenceService.analyzeTicket(
          businessAccountId,
          ticket.id,
          ticket.subject,
          ticket.description,
          ticket.customerEmail || ""
        ).catch((error) => console.error("Ticket analysis error:", error));
      }
      res.json(ticket);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/tickets", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { status, priority, category } = req.query;
      const filters = {};
      if (status) filters.status = status;
      if (priority) filters.priority = priority;
      if (category) filters.category = category;
      const tickets = await storage.getAllSupportTickets(businessAccountId, filters);
      res.json(tickets);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/tickets/stats", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const stats = await storage.getTicketStats(businessAccountId);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/analytics/automation", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const allTickets = await storage.getAllSupportTickets(businessAccountId);
      const totalTickets = allTickets.length;
      const aiResolvedTickets = allTickets.filter((t) => t.autoResolved === "true").length;
      const humanResolvedTickets = totalTickets - aiResolvedTickets;
      const aiResolutionRate = totalTickets > 0 ? aiResolvedTickets / totalTickets * 100 : 0;
      const humanInterventionRate = totalTickets > 0 ? humanResolvedTickets / totalTickets * 100 : 0;
      const hoursSaved = aiResolvedTickets * 1.75;
      const resolvedTickets = allTickets.filter((t) => t.resolvedAt);
      let totalAIResolveTime = 0, totalHumanResolveTime = 0, aiCount = 0, humanCount = 0;
      resolvedTickets.forEach((t) => {
        const resolveTime = (new Date(t.resolvedAt).getTime() - new Date(t.createdAt).getTime()) / (1e3 * 60 * 60);
        if (t.autoResolved === "true") {
          totalAIResolveTime += resolveTime;
          aiCount++;
        } else {
          totalHumanResolveTime += resolveTime;
          humanCount++;
        }
      });
      const feedbackBreakdown = {
        positive: allTickets.filter((t) => t.customerFeedback === "positive").length,
        negative: allTickets.filter((t) => t.customerFeedback === "negative").length,
        neutral: allTickets.filter((t) => !t.customerFeedback || t.customerFeedback === "neutral").length
      };
      const customerSatisfactionRate = feedbackBreakdown.positive > 0 ? feedbackBreakdown.positive / (feedbackBreakdown.positive + feedbackBreakdown.negative) * 100 : 0;
      const escalationReasons = {};
      allTickets.forEach((t) => {
        if (t.escalationReason) {
          const reason = t.escalationReason.split(":")[0] || "Other";
          escalationReasons[reason] = (escalationReasons[reason] || 0) + 1;
        }
      });
      const categoryBreakdown = {};
      allTickets.forEach((t) => {
        const category = t.category || "general";
        if (!categoryBreakdown[category]) categoryBreakdown[category] = { total: 0, aiResolved: 0 };
        categoryBreakdown[category].total++;
        if (t.autoResolved === "true") categoryBreakdown[category].aiResolved++;
      });
      const trendData = [];
      for (let i = 6; i >= 0; i--) {
        const date = /* @__PURE__ */ new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split("T")[0];
        const dayTickets = allTickets.filter((t) => new Date(t.createdAt).toISOString().split("T")[0] === dateStr);
        trendData.push({
          date: dateStr,
          aiResolved: dayTickets.filter((t) => t.autoResolved === "true").length,
          humanResolved: dayTickets.filter((t) => t.autoResolved !== "true" && t.status === "resolved").length,
          totalTickets: dayTickets.length
        });
      }
      res.json({
        aiResolutionRate,
        humanInterventionRate,
        averageAutoResolveTime: aiCount > 0 ? totalAIResolveTime / aiCount : 0,
        averageHumanResolveTime: humanCount > 0 ? totalHumanResolveTime / humanCount : 0,
        customerSatisfactionRate,
        totalTickets,
        aiResolvedTickets,
        humanResolvedTickets,
        hoursSaved,
        escalationReasons,
        feedbackBreakdown,
        categoryBreakdown,
        trendData
      });
    } catch (error) {
      console.error("[API] Error getting automation analytics:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/tickets/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const ticket = await storage.getSupportTicket(req.params.id, businessAccountId);
      if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
      }
      const [messages2, attachments] = await Promise.all([
        storage.getTicketMessages(ticket.id, businessAccountId),
        storage.getTicketAttachments(ticket.id, businessAccountId)
      ]);
      res.json({ ...ticket, messages: messages2, attachments });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/tickets/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedUpdates = insertSupportTicketSchema.partial().parse(req.body);
      const ticket = await storage.updateSupportTicket(req.params.id, businessAccountId, validatedUpdates);
      res.json(ticket);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/tickets/:id/status", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      const ticket = await storage.updateTicketStatus(req.params.id, businessAccountId, status);
      res.json(ticket);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/tickets/:id/priority", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { priority } = req.body;
      if (!priority) {
        return res.status(400).json({ error: "Priority is required" });
      }
      const ticket = await storage.updateTicketPriority(req.params.id, businessAccountId, priority);
      res.json(ticket);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets/:id/resolve", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { isAutoResolved, resolutionSummary } = req.body;
      const ticket = await storage.resolveTicket(
        req.params.id,
        businessAccountId,
        isAutoResolved || false,
        resolutionSummary
      );
      res.json(ticket);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets/:id/close", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const ticket = await storage.closeTicket(req.params.id, businessAccountId);
      res.json(ticket);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets/:id/reopen", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const ticket = await storage.reopenTicket(req.params.id, businessAccountId);
      res.json(ticket);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/tickets/:id/rating", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { rating, feedback } = req.body;
      if (!rating) {
        return res.status(400).json({ error: "Rating is required" });
      }
      const ticket = await storage.updateTicketRating(req.params.id, rating, feedback);
      res.json(ticket);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets/:id/analyze", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const ticket = await storage.getSupportTicket(req.params.id, businessAccountId);
      if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
      }
      const analysis = await ticketIntelligenceService.analyzeTicket(
        businessAccountId,
        ticket.id,
        ticket.subject,
        ticket.description,
        ticket.customerEmail || ""
      );
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets/:id/auto-resolve", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const ticket = await storage.getSupportTicket(req.params.id, businessAccountId);
      if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
      }
      const resolution = await ticketIntelligenceService.attemptAutoResolution(
        businessAccountId,
        ticket.id,
        ticket.subject,
        ticket.description
      );
      res.json(resolution);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets/:id/draft-response", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const ticket = await storage.getSupportTicket(req.params.id, businessAccountId);
      if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
      }
      const messages2 = await storage.getTicketMessages(ticket.id, businessAccountId);
      const conversationHistory = messages2.map((msg) => ({
        role: msg.senderType === "customer" ? "customer" : "agent",
        content: msg.message
      }));
      const draftResponse = await ticketIntelligenceService.generateAIDraftResponse(
        businessAccountId,
        ticket.id,
        ticket.subject,
        ticket.description,
        conversationHistory
      );
      res.json({ draftResponse });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets/:id/respond", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(403).json({ error: "No business account associated with user" });
      }
      const ticketId = req.params.id;
      const { message } = req.body;
      if (!message || !message.trim()) {
        return res.status(400).json({ error: "Message is required" });
      }
      const ticket = await storage.getSupportTicket(ticketId, businessAccountId);
      if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
      }
      const agentName = req.user?.username || "Agent";
      await storage.createTicketMessage({
        ticketId,
        senderName: agentName,
        senderType: "agent",
        senderId: req.user?.id,
        message,
        messageType: "text",
        isInternal: "false",
        aiDrafted: "false"
      });
      if (ticket.conversationId) {
        await storage.createMessage({
          conversationId: ticket.conversationId,
          role: "assistant",
          content: message
        });
      }
      if (ticket.status === "open") {
        await storage.updateSupportTicket(ticketId, businessAccountId, { status: "in_progress" });
      }
      if (ticket.aiDraftedResponse && ticket.aiDraftedResponse !== message) {
        const { aiLearningService: aiLearningService2 } = await Promise.resolve().then(() => (init_aiLearningService(), aiLearningService_exports));
        await aiLearningService2.learnFromHumanCorrection(
          businessAccountId,
          ticketId,
          ticket.description,
          ticket.aiDraftedResponse,
          message,
          ticket.category || "general"
        );
      }
      res.json({ success: true, message: "Response sent to customer" });
    } catch (error) {
      console.error("Error sending agent response:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets/:id/messages", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const ticket = await storage.getSupportTicket(req.params.id, businessAccountId);
      if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
      }
      const validatedData = insertTicketMessageSchema.parse({
        ...req.body,
        ticketId: req.params.id,
        isInternal: req.body.isInternal || "false"
      });
      const message = await storage.createTicketMessage(validatedData);
      res.json(message);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/tickets/:id/messages", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const messages2 = await storage.getTicketMessages(req.params.id, businessAccountId);
      res.json(messages2);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/tickets/:id/attachments", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const ticket = await storage.getSupportTicket(req.params.id, businessAccountId);
      if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
      }
      const attachmentData = {
        ...req.body,
        ticketId: req.params.id
      };
      const attachment = await storage.createTicketAttachment(attachmentData);
      res.json(attachment);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/tickets/:id/attachments", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const attachments = await storage.getTicketAttachments(req.params.id, businessAccountId);
      res.json(attachments);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/tickets/attachments/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteTicketAttachment(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/canned-responses", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const responseData = {
        ...req.body,
        businessAccountId
      };
      const cannedResponse = await storage.createCannedResponse(responseData);
      res.json(cannedResponse);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/canned-responses", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const responses = await storage.getAllCannedResponses(businessAccountId);
      res.json(responses);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/canned-responses/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const response = await storage.getCannedResponse(req.params.id, businessAccountId);
      if (!response) {
        return res.status(404).json({ error: "Canned response not found" });
      }
      res.json(response);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/canned-responses/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const response = await storage.updateCannedResponse(req.params.id, businessAccountId, req.body);
      res.json(response);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/canned-responses/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteCannedResponse(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/canned-responses/:id/use", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.incrementCannedResponseUsage(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/ticket-insights", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const insightData = {
        ...req.body,
        businessAccountId
      };
      const insight = await storage.createTicketInsight(insightData);
      res.json(insight);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/ticket-insights", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { status, insightType } = req.query;
      const filters = {};
      if (status) filters.status = status;
      if (insightType) filters.insightType = insightType;
      const insights = await storage.getAllTicketInsights(businessAccountId, filters);
      res.json(insights);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/ticket-insights/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const insight = await storage.getTicketInsight(req.params.id, businessAccountId);
      if (!insight) {
        return res.status(404).json({ error: "Insight not found" });
      }
      res.json(insight);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/ticket-insights/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const insight = await storage.updateTicketInsight(req.params.id, businessAccountId, req.body);
      res.json(insight);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/ticket-insights/:id/review", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      const userId = req.user?.id;
      if (!businessAccountId || !userId) {
        return res.status(400).json({ error: "Business account or user not found" });
      }
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      const insight = await storage.markInsightAsReviewed(req.params.id, businessAccountId, userId, status);
      res.json(insight);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/ticket-insights/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteTicketInsight(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/schedule-templates", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedData = insertScheduleTemplateSchema.parse({
        ...req.body,
        businessAccountId
      });
      const template = await storage.createScheduleTemplate(validatedData);
      res.json(template);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/schedule-templates", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const templates = await storage.getScheduleTemplates(businessAccountId);
      res.json(templates);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/schedule-templates/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const template = await storage.updateScheduleTemplate(req.params.id, businessAccountId, req.body);
      res.json(template);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/schedule-templates/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteScheduleTemplate(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/slot-overrides", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      console.log("[Slot Override] Request body:", req.body);
      const validatedData = insertSlotOverrideSchema.parse({
        ...req.body,
        slotDate: new Date(req.body.slotDate),
        durationMinutes: String(req.body.durationMinutes),
        businessAccountId
      });
      const override = await storage.createSlotOverride(validatedData);
      res.json(override);
    } catch (error) {
      console.error("[Slot Override] Validation error:", error);
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/slot-overrides", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { startDate, endDate } = req.query;
      if (!startDate || !endDate) {
        return res.status(400).json({ error: "startDate and endDate query parameters required" });
      }
      const overrides = await storage.getSlotOverridesForRange(
        businessAccountId,
        new Date(startDate),
        new Date(endDate)
      );
      res.json(overrides);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/slot-overrides/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { id } = req.params;
      const validatedData = insertSlotOverrideSchema.parse({
        ...req.body,
        slotDate: new Date(req.body.slotDate),
        durationMinutes: String(req.body.durationMinutes),
        businessAccountId
      });
      const updated = await storage.updateSlotOverride(id, businessAccountId, validatedData);
      if (!updated) {
        return res.status(404).json({ error: "Override not found" });
      }
      res.json(updated);
    } catch (error) {
      console.error("[API] Update slot override error:", error);
      res.status(400).json({ error: error.message });
    }
  });
  app2.delete("/api/slot-overrides/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteSlotOverride(req.params.id, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/appointments", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const validatedData = insertAppointmentSchema.parse({
        ...req.body,
        businessAccountId
      });
      const appointment = await storage.createAppointment(validatedData);
      res.json(appointment);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  app2.get("/api/appointments", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { startDate, endDate, status } = req.query;
      if (status && typeof status === "string") {
        const appointments3 = await storage.getAppointmentsByStatus(businessAccountId, status);
        return res.json(appointments3);
      }
      if (startDate && endDate) {
        const appointments3 = await storage.getAppointmentsForRange(
          businessAccountId,
          new Date(startDate),
          new Date(endDate)
        );
        return res.json(appointments3);
      }
      const appointments2 = await storage.getAllAppointments(businessAccountId);
      res.json(appointments2);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/appointments/:id/status", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { status, cancellationReason } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      const appointment = await storage.updateAppointmentStatus(
        req.params.id,
        businessAccountId,
        status,
        cancellationReason
      );
      res.json(appointment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/conversations", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { fromDate, toDate, search, page = "1", limit = "20" } = req.query;
      const pageNum = Math.max(1, parseInt(page) || 1);
      const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 20));
      const offset = (pageNum - 1) * limitNum;
      const result = await storage.getAllConversations(
        businessAccountId,
        {
          fromDate,
          toDate,
          search
        },
        limitNum,
        offset
      );
      const conversationIds = result.conversations.map((conv) => conv.id);
      const messageCounts = await storage.getMessageCountsForConversations(conversationIds);
      const conversationsWithCounts = result.conversations.map((conv) => ({
        ...conv,
        messageCount: messageCounts[conv.id] || 0
      }));
      res.json({
        conversations: conversationsWithCounts,
        total: result.total
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/conversations/:id/messages", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const conversationId = req.params.id;
      const messages2 = await storage.getMessagesByConversation(conversationId, businessAccountId);
      res.json(messages2);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/conversations/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const conversationId = req.params.id;
      await storage.deleteConversation(conversationId, businessAccountId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/journey-leads", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { fromDate, toDate, search, page = "1", limit = "20" } = req.query;
      const pageNum = Math.max(1, parseInt(page) || 1);
      const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 20));
      const offset = (pageNum - 1) * limitNum;
      const { sql: dsql, eq: eq5, and: and5, gte: gte3, lte: lte2, desc: desc3, or: or2, ilike: ilike2, inArray: inArray2 } = await import("drizzle-orm");
      const { conversationJourneys: conversationJourneys3, journeySessions: journeySessions2, journeyResponses: journeyResponses3, journeySteps: journeySteps2, conversations: conversations2 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
      let conditions = [eq5(journeySessions2.businessAccountId, businessAccountId)];
      if (fromDate) {
        conditions.push(gte3(journeySessions2.createdAt, new Date(fromDate)));
      }
      if (toDate) {
        conditions.push(lte2(journeySessions2.createdAt, new Date(toDate)));
      }
      if (search) {
        const searchTerm = `%${search}%`;
        conditions.push(
          or2(
            ilike2(conversations2.title, searchTerm),
            ilike2(conversationJourneys3.name, searchTerm)
          )
        );
      }
      const countResult = await db.select({ count: dsql`count(distinct ${journeySessions2.id})` }).from(journeySessions2).leftJoin(conversations2, eq5(journeySessions2.conversationId, conversations2.id)).leftJoin(conversationJourneys3, eq5(journeySessions2.journeyId, conversationJourneys3.id)).where(and5(...conditions));
      const total = Number(countResult[0]?.count || 0);
      const sessions2 = await db.select({
        sessionId: journeySessions2.id,
        journeyId: journeySessions2.journeyId,
        journeyName: conversationJourneys3.name,
        conversationId: journeySessions2.conversationId,
        conversationTitle: conversations2.title,
        completed: journeySessions2.completed,
        createdAt: journeySessions2.createdAt
      }).from(journeySessions2).leftJoin(conversations2, eq5(journeySessions2.conversationId, conversations2.id)).leftJoin(conversationJourneys3, eq5(journeySessions2.journeyId, conversationJourneys3.id)).where(and5(...conditions)).orderBy(desc3(journeySessions2.createdAt)).limit(limitNum).offset(offset);
      const sessionIds = sessions2.map((s) => s.sessionId);
      const responses = sessionIds.length > 0 ? await db.select({
        sessionId: journeyResponses3.sessionId,
        response: journeyResponses3.response,
        questionText: journeySteps2.questionText,
        stepOrder: journeySteps2.stepOrder
      }).from(journeyResponses3).leftJoin(journeySteps2, eq5(journeyResponses3.stepId, journeySteps2.id)).where(inArray2(journeyResponses3.sessionId, sessionIds)).orderBy(journeySteps2.stepOrder) : [];
      const journeyLeads = sessions2.map((session) => {
        const sessionResponses = responses.filter((r) => r.sessionId === session.sessionId).map((r) => ({
          question: r.questionText || "Unknown",
          answer: r.response,
          stepOrder: r.stepOrder || 0
        }));
        return {
          id: session.sessionId,
          journeyName: session.journeyName || "Unknown Journey",
          conversationId: session.conversationId,
          conversationTitle: session.conversationTitle || "Untitled Conversation",
          completed: session.completed === "true",
          responses: sessionResponses,
          createdAt: session.createdAt
        };
      });
      res.json({
        journeyLeads,
        total
      });
    } catch (error) {
      console.error("[Journey Leads API] Error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/about", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const account = await storage.getBusinessAccount(businessAccountId);
      if (!account) {
        return res.status(404).json({ error: "Business account not found" });
      }
      res.json({
        name: account.name,
        description: account.description || "",
        website: account.website || ""
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/about", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { description } = req.body;
      if (typeof description !== "string") {
        return res.status(400).json({ error: "Description must be a string" });
      }
      const account = await storage.updateBusinessAccountDescription(businessAccountId, description);
      res.json({
        name: account.name,
        description: account.description || ""
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/website-analysis", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const analysis = await storage.getWebsiteAnalysis(businessAccountId);
      if (!analysis) {
        return res.json({
          status: "not_started",
          websiteUrl: "",
          analyzedContent: null
        });
      }
      res.json({
        status: analysis.status,
        websiteUrl: analysis.websiteUrl,
        analyzedContent: analysis.analyzedContent ? JSON.parse(analysis.analyzedContent) : null,
        errorMessage: analysis.errorMessage,
        lastAnalyzedAt: analysis.lastAnalyzedAt
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/website-analysis", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { websiteUrl, additionalPages, analyzeOnlyAdditional } = req.body;
      if (!websiteUrl || typeof websiteUrl !== "string") {
        return res.status(400).json({ error: "Website URL is required" });
      }
      let pagesToAnalyze = [];
      if (analyzeOnlyAdditional) {
        if (!additionalPages || !Array.isArray(additionalPages) || additionalPages.length === 0) {
          return res.status(400).json({ error: "No additional pages provided" });
        }
        pagesToAnalyze = additionalPages;
      } else {
        pagesToAnalyze = [websiteUrl];
        if (additionalPages && Array.isArray(additionalPages)) {
          pagesToAnalyze.push(...additionalPages);
        }
      }
      try {
        const baseUrl = new URL(websiteUrl);
        for (const page of pagesToAnalyze) {
          const pageUrl = new URL(page);
          if (pageUrl.hostname !== baseUrl.hostname) {
            return res.status(400).json({
              error: "All pages must be from the same domain as the configured website"
            });
          }
        }
      } catch (error) {
        return res.status(400).json({ error: "Invalid URL format" });
      }
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      if (!businessAccount?.openaiApiKey) {
        return res.status(400).json({ error: "OpenAI API key not configured. Please contact SuperAdmin to set it up." });
      }
      const apiKey = businessAccount.openaiApiKey;
      const { websiteAnalysisService: websiteAnalysisService2 } = await Promise.resolve().then(() => (init_websiteAnalysisService(), websiteAnalysisService_exports));
      await storage.upsertWebsiteAnalysis(businessAccountId, {
        websiteUrl,
        status: "pending"
      });
      if (!additionalPages || additionalPages.length === 0) {
        websiteAnalysisService2.analyzeWebsite(websiteUrl, businessAccountId, apiKey).catch((error) => {
          console.error("[Website Analysis] Error:", error);
        });
      } else {
        const shouldAppend = analyzeOnlyAdditional || additionalPages?.length > 0;
        websiteAnalysisService2.analyzeWebsitePages(pagesToAnalyze, businessAccountId, apiKey, shouldAppend).catch((error) => {
          console.error("[Website Analysis] Error:", error);
        });
      }
      const message = analyzeOnlyAdditional ? `Analyzing ${pagesToAnalyze.length} additional ${pagesToAnalyze.length === 1 ? "page" : "pages"}. Data will be merged with existing analysis...` : pagesToAnalyze.length > 1 ? `Website analysis started for ${pagesToAnalyze.length} pages. This may take a few minutes...` : "Website analysis started. This may take a minute...";
      res.json({
        status: "pending",
        message
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/website-analysis", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { analyzedContent } = req.body;
      if (!analyzedContent) {
        return res.status(400).json({ error: "Analyzed content is required" });
      }
      const validationResult = updateWebsiteAnalysisSchema.safeParse(analyzedContent);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid content format",
          details: validationResult.error.errors
        });
      }
      const existingAnalysis = await storage.getWebsiteAnalysis(businessAccountId);
      if (!existingAnalysis) {
        return res.status(404).json({ error: "No website analysis found to update" });
      }
      await storage.upsertWebsiteAnalysis(businessAccountId, {
        websiteUrl: existingAnalysis.websiteUrl,
        status: "completed",
        analyzedContent: JSON.stringify(validationResult.data)
      });
      res.json({
        success: true,
        message: "Website analysis content updated successfully"
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/website-analysis", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      await storage.deleteWebsiteAnalysis(businessAccountId);
      await storage.deleteAnalyzedPages(businessAccountId);
      res.json({
        success: true,
        message: "Website analysis reset successfully"
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/analyzed-pages", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const pages = await storage.getAnalyzedPages(businessAccountId);
      res.json(pages);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.delete("/api/analyzed-pages/:id", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { id } = req.params;
      await storage.deleteAnalyzedPage(id, businessAccountId);
      businessContextCache.invalidate(`business_context_${businessAccountId}`);
      res.json({ success: true, message: "Analyzed page deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/widget-settings/avatar/upload", requireAuth, requireBusinessAccount, avatarUpload.single("avatar"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }
      const avatarUrl = `/avatars/custom/${req.file.filename}`;
      res.json({ avatarUrl });
    } catch (error) {
      console.error("Error uploading avatar:", error);
      res.status(500).json({ error: error.message || "Failed to upload avatar" });
    }
  });
  app2.put("/api/widget-settings/avatar", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { avatarType, avatarUrl } = req.body;
      const validAvatarTypes = ["none", "preset-female-1", "preset-female-2", "preset-female-3", "preset-male-1", "preset-male-2", "preset-male-3", "custom"];
      if (!avatarType || !validAvatarTypes.includes(avatarType)) {
        return res.status(400).json({ error: "Invalid avatar type" });
      }
      if (avatarType === "custom" && !avatarUrl) {
        return res.status(400).json({ error: "Avatar URL is required for custom avatars" });
      }
      const updateData = {
        avatarType
      };
      if (avatarType === "custom") {
        updateData.avatarUrl = avatarUrl;
      } else {
        updateData.avatarUrl = null;
      }
      const settings = await storage.upsertWidgetSettings(businessAccountId, updateData);
      res.json(settings);
    } catch (error) {
      console.error("Error updating avatar:", error);
      res.status(500).json({ error: error.message || "Failed to update avatar" });
    }
  });
  app2.get("/api/widget-settings/public", async (req, res) => {
    try {
      const businessAccountId = req.query.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account ID required" });
      }
      let settings = await storage.getWidgetSettings(businessAccountId);
      if (!settings) {
        settings = await storage.upsertWidgetSettings(businessAccountId, {});
      }
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      const voiceModeEnabled = businessAccount?.voiceModeEnabled === "true";
      const chatMode = !voiceModeEnabled ? "chat-only" : settings.chatMode || "both";
      res.json({ ...settings, voiceModeEnabled, chatMode });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/widget-settings", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      let settings = await storage.getWidgetSettings(businessAccountId);
      if (!settings) {
        settings = await storage.upsertWidgetSettings(businessAccountId, {});
      }
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      const voiceModeEnabled = businessAccount?.voiceModeEnabled === "true";
      const chatMode = !voiceModeEnabled ? "chat-only" : settings.chatMode || "both";
      const safeSettings = {
        ...settings,
        voiceModeEnabled,
        chatMode,
        twilioAccountSid: settings.twilioAccountSid ? `AC...${settings.twilioAccountSid.slice(-4)}` : null,
        twilioAuthToken: settings.twilioAuthToken ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" : null
      };
      res.json(safeSettings);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/widget-settings", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const businessAccount = await storage.getBusinessAccount(businessAccountId);
      if (!businessAccount) {
        return res.status(404).json({ error: "Business account not found" });
      }
      let {
        chatColor,
        chatColorEnd,
        widgetHeaderText,
        welcomeMessageType,
        welcomeMessage,
        buttonStyle,
        buttonAnimation,
        personality,
        currency,
        customInstructions,
        appointmentBookingEnabled,
        enableCartRecovery,
        recoveryTriggerMinutes,
        recoveryDiscountType,
        recoveryDiscountValue,
        recoveryEmailEnabled,
        recoveryWhatsappEnabled,
        twilioAccountSid,
        twilioAuthToken,
        twilioWhatsappFrom,
        widgetWidth,
        widgetHeight,
        widgetPosition,
        bubbleSize,
        sizePreset,
        autoOpenChat,
        voiceSelection,
        voiceModeStyle,
        chatMode,
        conversationStarters,
        conversationStartersEnabled,
        inactivityNudgeEnabled,
        inactivityNudgeDelay,
        inactivityNudgeMessage,
        proactiveNudgeEnabled,
        proactiveNudgeDelay,
        proactiveNudgeMessage
      } = req.body;
      if (businessAccount.voiceModeEnabled === "false" && chatMode !== "chat-only") {
        chatMode = "chat-only";
      }
      const updateData = {};
      if (chatColor !== void 0) updateData.chatColor = chatColor;
      if (chatColorEnd !== void 0) updateData.chatColorEnd = chatColorEnd;
      if (widgetHeaderText !== void 0) updateData.widgetHeaderText = widgetHeaderText;
      if (welcomeMessageType !== void 0) updateData.welcomeMessageType = welcomeMessageType;
      if (welcomeMessage !== void 0) updateData.welcomeMessage = welcomeMessage;
      if (buttonStyle !== void 0) updateData.buttonStyle = buttonStyle;
      if (buttonAnimation !== void 0) updateData.buttonAnimation = buttonAnimation;
      if (personality !== void 0) updateData.personality = personality;
      if (currency !== void 0) updateData.currency = currency;
      if (customInstructions !== void 0) updateData.customInstructions = customInstructions;
      if (widgetWidth !== void 0) updateData.widgetWidth = widgetWidth;
      if (widgetHeight !== void 0) updateData.widgetHeight = widgetHeight;
      if (widgetPosition !== void 0) updateData.widgetPosition = widgetPosition;
      if (bubbleSize !== void 0) updateData.bubbleSize = bubbleSize;
      if (sizePreset !== void 0) updateData.sizePreset = sizePreset;
      if (autoOpenChat !== void 0) updateData.autoOpenChat = autoOpenChat;
      if (voiceSelection !== void 0) updateData.voiceSelection = voiceSelection;
      if (voiceModeStyle !== void 0) updateData.voiceModeStyle = voiceModeStyle;
      if (chatMode !== void 0) updateData.chatMode = chatMode;
      if (conversationStarters !== void 0) updateData.conversationStarters = conversationStarters;
      if (conversationStartersEnabled !== void 0) updateData.conversationStartersEnabled = conversationStartersEnabled;
      if (inactivityNudgeEnabled !== void 0) updateData.inactivityNudgeEnabled = inactivityNudgeEnabled;
      if (inactivityNudgeDelay !== void 0) updateData.inactivityNudgeDelay = inactivityNudgeDelay;
      if (inactivityNudgeMessage !== void 0) updateData.inactivityNudgeMessage = inactivityNudgeMessage;
      if (proactiveNudgeEnabled !== void 0) updateData.proactiveNudgeEnabled = proactiveNudgeEnabled;
      if (proactiveNudgeDelay !== void 0) updateData.proactiveNudgeDelay = proactiveNudgeDelay;
      if (proactiveNudgeMessage !== void 0) updateData.proactiveNudgeMessage = proactiveNudgeMessage;
      if (appointmentBookingEnabled !== void 0) updateData.appointmentBookingEnabled = appointmentBookingEnabled;
      if (enableCartRecovery !== void 0) updateData.enableCartRecovery = enableCartRecovery;
      if (recoveryTriggerMinutes !== void 0) updateData.recoveryTriggerMinutes = recoveryTriggerMinutes;
      if (recoveryDiscountType !== void 0) updateData.recoveryDiscountType = recoveryDiscountType;
      if (recoveryDiscountValue !== void 0) updateData.recoveryDiscountValue = recoveryDiscountValue;
      if (recoveryEmailEnabled !== void 0) updateData.recoveryEmailEnabled = recoveryEmailEnabled;
      if (recoveryWhatsappEnabled !== void 0) updateData.recoveryWhatsappEnabled = recoveryWhatsappEnabled;
      if (twilioAccountSid !== void 0 && twilioAccountSid !== "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" && twilioAccountSid !== "") {
        updateData.twilioAccountSid = twilioAccountSid;
      }
      if (twilioAuthToken !== void 0 && twilioAuthToken !== "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" && twilioAuthToken !== "") {
        updateData.twilioAuthToken = twilioAuthToken;
      }
      if (twilioWhatsappFrom !== void 0) updateData.twilioWhatsappFrom = twilioWhatsappFrom;
      if (personality !== void 0 || welcomeMessageType !== void 0 || customInstructions !== void 0) {
        updateData.cachedIntro = null;
        const { businessContextCache: businessContextCache2 } = await Promise.resolve().then(() => (init_businessContextCache(), businessContextCache_exports));
        const cacheKey = `business_context_${businessAccountId}`;
        businessContextCache2.invalidate(cacheKey);
        console.log("[Cache] Cleared business context cache due to settings change");
      }
      const settings = await storage.upsertWidgetSettings(businessAccountId, updateData);
      const safeSettings = {
        ...settings,
        twilioAccountSid: settings.twilioAccountSid ? `AC...${settings.twilioAccountSid.slice(-4)}` : null,
        twilioAuthToken: settings.twilioAuthToken ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" : null
      };
      res.json(safeSettings);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/training/lead-config", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const settings = await storage.getWidgetSettings(businessAccountId);
      if (!settings) {
        return res.status(404).json({ error: "Settings not found" });
      }
      const defaultConfig = {
        fields: [
          { id: "name", enabled: true, required: true, priority: 1, captureStrategy: "smart" },
          { id: "mobile", enabled: false, required: false, priority: 2, captureStrategy: "smart" },
          { id: "whatsapp", enabled: false, required: false, priority: 3, captureStrategy: "smart" },
          { id: "email", enabled: false, required: false, priority: 4, captureStrategy: "smart" }
        ],
        captureStrategy: "smart"
      };
      let storedConfig = settings.leadTrainingConfig || defaultConfig;
      if (storedConfig && storedConfig.fields) {
        const defaultPriorities = { name: 1, mobile: 2, whatsapp: 3, email: 4 };
        const normalizedFields = ["name", "mobile", "whatsapp", "email"].map((id) => {
          const existingField = storedConfig.fields?.find((f) => f.id === id);
          if (existingField) {
            return {
              ...existingField,
              priority: existingField.priority ?? defaultPriorities[id],
              captureStrategy: existingField.captureStrategy || "smart"
              // Default to 'smart' if missing
            };
          } else {
            return {
              id,
              enabled: false,
              required: false,
              priority: defaultPriorities[id],
              captureStrategy: "smart"
            };
          }
        });
        storedConfig = {
          ...storedConfig,
          fields: normalizedFields
        };
      }
      const parseResult = leadTrainingConfigSchema.safeParse(storedConfig);
      if (!parseResult.success) {
        console.warn("[Lead Config] Invalid stored config, returning defaults:", parseResult.error);
        return res.json(defaultConfig);
      }
      res.json(parseResult.data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.put("/api/training/lead-config", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const parseResult = leadTrainingConfigSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({
          error: "Invalid lead training configuration",
          details: parseResult.error.errors
        });
      }
      const leadConfig = parseResult.data;
      await storage.upsertWidgetSettings(businessAccountId, {
        leadTrainingConfig: leadConfig
      });
      businessContextCache.invalidate(`business_context_${businessAccountId}`);
      res.json(leadConfig);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/voice-preview", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const voice = req.query.voice;
      if (!voice || !["alloy", "echo", "fable", "onyx", "nova", "shimmer"].includes(voice)) {
        return res.status(400).json({ error: "Invalid voice selection" });
      }
      const apiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      if (!apiKey) {
        return res.status(400).json({ error: "OpenAI API key not configured" });
      }
      const openai = new OpenAI8({ apiKey });
      const sampleText = "Hello! I'm Chroney, your AI assistant. How can I help you today?";
      const mp3Response = await openai.audio.speech.create({
        model: "tts-1",
        voice,
        input: sampleText,
        speed: 1
      });
      const buffer = Buffer.from(await mp3Response.arrayBuffer());
      res.setHeader("Content-Type", "audio/mpeg");
      res.setHeader("Content-Length", buffer.length);
      res.setHeader("Cache-Control", "public, max-age=3600");
      res.send(buffer);
    } catch (error) {
      console.error("Error generating voice preview:", error);
      res.status(500).json({ error: error.message || "Failed to generate voice preview" });
    }
  });
  app2.get("/api/settings/openai-key", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const apiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      const maskedKey = apiKey ? `sk-...${apiKey.slice(-4)}` : null;
      res.json({
        hasKey: !!apiKey,
        maskedKey
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.put("/api/settings/openai-key", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { apiKey } = req.body;
      if (apiKey && typeof apiKey === "string") {
        if (!apiKey.startsWith("sk-")) {
          return res.status(400).json({ error: "Invalid OpenAI API key format. Key should start with 'sk-'" });
        }
        if (apiKey.length < 20) {
          return res.status(400).json({ error: "Invalid OpenAI API key format. Key is too short." });
        }
      }
      const saveKey = apiKey && apiKey.trim() ? apiKey.trim() : null;
      await storage.updateBusinessAccountOpenAIKey(businessAccountId, saveKey);
      const maskedKey = saveKey ? `sk-...${saveKey.slice(-4)}` : null;
      res.json({
        success: true,
        hasKey: !!saveKey,
        maskedKey
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/widget-settings/generate-starters", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const apiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      if (!apiKey) {
        return res.status(400).json({ error: "OpenAI API key not configured" });
      }
      const openai = new OpenAI8({ apiKey });
      const [products3, faqs3, widgetSettings2, businessAccount] = await Promise.all([
        storage.getAllProducts(businessAccountId),
        storage.getAllFaqs(businessAccountId),
        storage.getWidgetSettings(businessAccountId),
        storage.getBusinessAccount(businessAccountId)
      ]);
      const contextParts = [];
      if (businessAccount?.name) {
        contextParts.push(`Business: ${businessAccount.name}`);
      }
      if (widgetSettings2?.customInstructions) {
        contextParts.push(`Custom Instructions: ${widgetSettings2.customInstructions}`);
      }
      if (products3 && products3.length > 0) {
        const productList = products3.slice(0, 10).map((p) => `- ${p.name}${p.price ? ` ($${p.price})` : ""}`).join("\n");
        contextParts.push(`Products:
${productList}`);
      }
      if (faqs3 && faqs3.length > 0) {
        const faqList = faqs3.slice(0, 5).map((f) => `- ${f.question}`).join("\n");
        contextParts.push(`Common Questions:
${faqList}`);
      }
      const context = contextParts.join("\n\n");
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a helpful AI assistant that generates engaging conversation starters for a chatbot. Generate 3 short, natural questions (6-12 words each) that customers might ask based on the business context. Make them conversational, specific to the business, and diverse in topics. Focus on products, services, common questions, or general help.`
          },
          {
            role: "user",
            content: `Generate 3 conversation starter questions for this business:

${context || "General business chatbot"}

Format: Return only a JSON array of 3 strings, nothing else. Example: ["Question 1?", "Question 2?", "Question 3?"]`
          }
        ],
        temperature: 0.8,
        max_tokens: 200
      });
      const generatedText = completion.choices[0].message.content?.trim() || "[]";
      let starters;
      try {
        starters = JSON.parse(generatedText);
        if (!Array.isArray(starters) || starters.length === 0) {
          throw new Error("Invalid response format");
        }
        starters = starters.slice(0, 3);
      } catch (parseError) {
        starters = [
          "What products do you offer?",
          "How can you help me today?",
          "Tell me about your services"
        ];
      }
      await storage.upsertWidgetSettings(businessAccountId, {
        conversationStarters: JSON.stringify(starters)
      });
      res.json({ starters });
    } catch (error) {
      console.error("Error generating conversation starters:", error);
      res.status(500).json({ error: error.message || "Failed to generate conversation starters" });
    }
  });
  app2.post("/api/widget/session-start", async (req, res) => {
    try {
      const {
        businessAccountId,
        sessionToken,
        pageUrl,
        referrer,
        utmSource,
        utmMedium,
        utmCampaign,
        deviceType,
        browser,
        os,
        userAgent,
        timezone,
        country: clientCountry,
        city: clientCity
      } = req.body;
      if (!businessAccountId || !sessionToken) {
        return res.status(400).json({ error: "businessAccountId and sessionToken are required" });
      }
      let country = clientCountry || req.headers["cf-ipcountry"] || req.headers["x-vercel-ip-country"] || req.headers["x-country"] || null;
      let city = clientCity || req.headers["cf-ipcity"] || req.headers["x-vercel-ip-city"] || req.headers["x-city"] || null;
      if (!country || !city) {
        try {
          const clientIp = req.headers["x-forwarded-for"]?.split(",")[0].trim() || req.socket.remoteAddress || "unknown";
          if (clientIp && clientIp !== "unknown" && !clientIp.startsWith("127.") && !clientIp.startsWith("192.168.") && !clientIp.startsWith("10.")) {
            const geoResponse = await fetch(`http://ip-api.com/json/${clientIp}?fields=status,country,city`);
            if (geoResponse.ok) {
              const geoData = await geoResponse.json();
              if (geoData.status === "success") {
                country = country || geoData.country;
                city = city || geoData.city;
                console.log(`[Visitor Tracking] Geo-located IP ${clientIp}: ${city}, ${country}`);
              }
            }
          }
        } catch (error) {
          console.warn("[Visitor Tracking] Geolocation failed:", error);
        }
      }
      const existingSession = await storage.getVisitorSessionByToken(sessionToken, businessAccountId);
      if (existingSession) {
        const updates = {
          lastSeenAt: /* @__PURE__ */ new Date(),
          pageUrl: pageUrl || existingSession.pageUrl
        };
        if (country && !existingSession.country) {
          updates.country = country;
        }
        if (city && !existingSession.city) {
          updates.city = city;
        }
        const updated = await storage.updateVisitorSession(existingSession.id, updates);
        return res.json({ sessionId: updated.id, isNew: false });
      }
      const session = await storage.createVisitorSession({
        businessAccountId,
        sessionToken,
        pageUrl,
        referrer,
        utmSource,
        utmMedium,
        utmCampaign,
        deviceType,
        browser,
        os,
        userAgent,
        timezone,
        country,
        city,
        widgetOpened: "false",
        messagesCount: "0",
        convertedToLead: "false",
        sessionDurationSeconds: "0"
      });
      res.json({ sessionId: session.id, isNew: true });
    } catch (error) {
      console.error("[Visitor Session] Error starting session:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/widget/session-heartbeat", async (req, res) => {
    try {
      const { sessionToken, businessAccountId, widgetOpened, durationSeconds } = req.body;
      if (!sessionToken || !businessAccountId) {
        return res.status(400).json({ error: "sessionToken and businessAccountId are required" });
      }
      const session = await storage.getVisitorSessionByToken(sessionToken, businessAccountId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      const updates = {
        lastSeenAt: /* @__PURE__ */ new Date()
      };
      if (widgetOpened !== void 0) {
        updates.widgetOpened = widgetOpened ? "true" : "false";
      }
      if (durationSeconds !== void 0) {
        updates.sessionDurationSeconds = durationSeconds.toString();
      }
      await storage.updateVisitorSession(session.id, updates);
      res.json({ success: true });
    } catch (error) {
      console.error("[Visitor Session] Error updating heartbeat:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/widget/session-event", async (req, res) => {
    try {
      const { sessionToken, businessAccountId, eventType, conversationId, leadId } = req.body;
      if (!sessionToken || !businessAccountId || !eventType) {
        return res.status(400).json({ error: "sessionToken, businessAccountId and eventType are required" });
      }
      const session = await storage.getVisitorSessionByToken(sessionToken, businessAccountId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      const updates = {
        lastSeenAt: /* @__PURE__ */ new Date()
      };
      if (eventType === "message_sent") {
        const currentCount = parseInt(session.messagesCount || "0");
        updates.messagesCount = (currentCount + 1).toString();
        updates.widgetOpened = "true";
      }
      if (eventType === "lead_captured") {
        updates.convertedToLead = "true";
        if (leadId) {
          updates.leadId = leadId;
        }
      }
      if (conversationId) {
        updates.conversationId = conversationId;
      }
      await storage.updateVisitorSession(session.id, updates);
      res.json({ success: true });
    } catch (error) {
      console.error("[Visitor Session] Error recording event:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/visitor-sessions/stats", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { fromDate, toDate } = req.query;
      const stats = await storage.getVisitorSessionStats(businessAccountId, {
        fromDate,
        toDate
      });
      res.json(stats);
    } catch (error) {
      console.error("[Visitor Session] Error getting stats:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/visitor-sessions", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { fromDate, toDate } = req.query;
      const sessions2 = await storage.getVisitorSessions(businessAccountId, {
        fromDate,
        toDate
      });
      res.json(sessions2);
    } catch (error) {
      console.error("[Visitor Session] Error getting sessions:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/settings/shopify", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const credentials = await storage.getShopifyCredentials(businessAccountId);
      const maskedToken = credentials.accessToken ? `${credentials.accessToken.slice(0, 8)}...${credentials.accessToken.slice(-4)}` : null;
      res.json({
        storeUrl: credentials.storeUrl,
        hasToken: !!credentials.accessToken,
        maskedToken
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.put("/api/settings/shopify", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { storeUrl, accessToken } = req.body;
      if (storeUrl && typeof storeUrl === "string") {
        const trimmedUrl = storeUrl.trim().toLowerCase();
        if (!trimmedUrl.endsWith(".myshopify.com")) {
          return res.status(400).json({
            error: "Invalid Shopify store URL. It should end with '.myshopify.com'"
          });
        }
      }
      const saveUrl = storeUrl && storeUrl.trim() ? storeUrl.trim() : null;
      const saveToken = accessToken && accessToken.trim() ? accessToken.trim() : null;
      await storage.updateShopifyCredentials(businessAccountId, saveUrl, saveToken);
      const maskedToken = saveToken ? `${saveToken.slice(0, 8)}...${saveToken.slice(-4)}` : null;
      res.json({
        success: true,
        storeUrl: saveUrl,
        hasToken: !!saveToken,
        maskedToken
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.post("/api/shopify/import", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const credentials = await storage.getShopifyCredentials(businessAccountId);
      if (!credentials.storeUrl || !credentials.accessToken) {
        return res.status(400).json({
          error: "Shopify credentials not configured. Please add your store URL and access token in Settings first."
        });
      }
      const { ShopifyService: ShopifyService2 } = await Promise.resolve().then(() => (init_shopifyService(), shopifyService_exports));
      const shopifyService = new ShopifyService2(credentials.storeUrl, credentials.accessToken);
      const isConnected = await shopifyService.testConnection();
      if (!isConnected) {
        return res.status(400).json({
          error: "Failed to connect to Shopify. Please verify:\n\u2022 Your store URL is correct (e.g., yourstore.myshopify.com)\n\u2022 Your access token starts with 'shpat_' and is valid\n\u2022 Your custom app has 'read_products' permission enabled\n\u2022 The app is installed in your Shopify store"
        });
      }
      const shopifyProducts = await shopifyService.fetchProducts(250);
      const importedCount = 0;
      const updatedCount = 0;
      const skippedCount = 0;
      for (const shopifyProduct of shopifyProducts) {
        try {
          const existingProducts = await storage.getAllProducts(businessAccountId);
          const existing = existingProducts.find((p) => p.shopifyProductId === shopifyProduct.shopifyId);
          if (existing) {
            await storage.updateProduct(existing.id, businessAccountId, {
              name: shopifyProduct.name,
              description: shopifyProduct.description,
              price: shopifyProduct.price || void 0,
              imageUrl: shopifyProduct.imageUrl || void 0,
              shopifyLastSyncedAt: /* @__PURE__ */ new Date()
            });
          } else {
            await storage.createProduct({
              businessAccountId,
              name: shopifyProduct.name,
              description: shopifyProduct.description,
              price: shopifyProduct.price || void 0,
              imageUrl: shopifyProduct.imageUrl || void 0,
              source: "shopify",
              shopifyProductId: shopifyProduct.shopifyId,
              shopifyLastSyncedAt: /* @__PURE__ */ new Date(),
              isEditable: "false"
            });
          }
        } catch (productError) {
          console.error("[Shopify Import] Failed to import product:", productError);
        }
      }
      res.json({
        success: true,
        message: `Successfully imported ${shopifyProducts.length} products from Shopify`,
        imported: shopifyProducts.length
      });
    } catch (error) {
      console.error("[Shopify Import] Error:", error);
      res.status(500).json({ error: error.message || "Failed to import products from Shopify" });
    }
  });
  const syncRateLimiter = /* @__PURE__ */ new Map();
  const SYNC_COOLDOWN_MS = 5 * 60 * 1e3;
  app2.post("/api/shopify/sync-now", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const lastSync = syncRateLimiter.get(businessAccountId);
      const now = Date.now();
      if (lastSync && now - lastSync < SYNC_COOLDOWN_MS) {
        const remainingTime = Math.ceil((SYNC_COOLDOWN_MS - (now - lastSync)) / 1e3 / 60);
        return res.status(429).json({
          success: false,
          error: `Please wait ${remainingTime} minute(s) before syncing again to avoid rate limits.`
        });
      }
      syncRateLimiter.set(businessAccountId, now);
      const { shopifySyncScheduler: shopifySyncScheduler2 } = await Promise.resolve().then(() => (init_shopifySyncScheduler(), shopifySyncScheduler_exports));
      const result = await shopifySyncScheduler2.syncNow(businessAccountId);
      if (!result.success) {
        syncRateLimiter.delete(businessAccountId);
      }
      if (result.success) {
        res.json(result);
      } else {
        res.status(400).json(result);
      }
    } catch (error) {
      console.error("[Shopify Sync Now] Error:", error);
      syncRateLimiter.delete(req.user?.businessAccountId || "");
      res.status(500).json({
        success: false,
        error: error.message || "Failed to sync products from Shopify"
      });
    }
  });
  app2.get("/api/shopify/auto-sync", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const settings = await storage.getShopifyAutoSyncSettings(businessAccountId);
      res.json(settings);
    } catch (error) {
      console.error("[Shopify Auto-Sync Settings] Error:", error);
      res.status(500).json({ error: error.message || "Failed to get auto-sync settings" });
    }
  });
  app2.put("/api/shopify/auto-sync", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { enabled, frequency } = req.body;
      if (typeof enabled !== "boolean") {
        return res.status(400).json({ error: "Invalid enabled value" });
      }
      const validFrequencies = [6, 12, 24, 48];
      if (!validFrequencies.includes(frequency)) {
        return res.status(400).json({ error: "Invalid frequency. Must be 6, 12, 24, or 48 hours" });
      }
      await storage.updateShopifyAutoSync(businessAccountId, enabled, frequency);
      const updated = await storage.getShopifyAutoSyncSettings(businessAccountId);
      res.json({ success: true, settings: updated });
    } catch (error) {
      console.error("[Shopify Auto-Sync Update] Error:", error);
      res.status(500).json({ error: error.message || "Failed to update auto-sync settings" });
    }
  });
  app2.post("/api/products/import-excel", requireAuth, requireBusinessAccount, excelUpload.single("file"), async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }
      const XLSX = await import("xlsx");
      const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);
      if (data.length === 0) {
        return res.status(400).json({ error: "Excel file is empty or invalid format" });
      }
      let importedCount = 0;
      let skippedCount = 0;
      const errors = [];
      for (const row of data) {
        try {
          const rowData = {};
          for (const key in row) {
            rowData[key.toLowerCase().trim()] = row[key];
          }
          const name = rowData["name"] || rowData["product name"] || rowData["title"];
          const description = rowData["description"] || rowData["desc"] || "";
          const price = rowData["price"] || rowData["cost"] || null;
          const imageUrl = rowData["image"] || rowData["image url"] || rowData["imageurl"] || null;
          const categoriesStr = rowData["categories"] || rowData["category"] || "";
          const tagsStr = rowData["tags"] || rowData["tag"] || "";
          if (!name) {
            skippedCount++;
            errors.push(`Row skipped: Missing product name`);
            continue;
          }
          const product = await storage.createProduct({
            businessAccountId,
            name: String(name).trim(),
            description: String(description).trim(),
            price: price ? String(price) : void 0,
            imageUrl: imageUrl ? String(imageUrl).trim() : void 0,
            source: "manual",
            isEditable: "true"
          });
          if (categoriesStr && String(categoriesStr).trim()) {
            const categoryNames = String(categoriesStr).split(",").map((c) => c.trim()).filter((c) => c.length > 0);
            for (const categoryName of categoryNames) {
              try {
                const allCategories = await storage.getAllCategories(businessAccountId);
                let category = allCategories.find((c) => c.name.toLowerCase() === categoryName.toLowerCase());
                if (!category) {
                  category = await storage.createCategory({
                    businessAccountId,
                    name: categoryName
                  });
                }
                await storage.assignProductToCategory(product.id, category.id);
              } catch (catError) {
                console.error("[Excel Import] Failed to add category:", catError);
              }
            }
          }
          if (tagsStr && String(tagsStr).trim()) {
            const tagNames = String(tagsStr).split(",").map((t) => t.trim()).filter((t) => t.length > 0);
            for (const tagName of tagNames) {
              try {
                const allTags = await storage.getAllTags(businessAccountId);
                let tag = allTags.find((t) => t.name.toLowerCase() === tagName.toLowerCase());
                if (!tag) {
                  tag = await storage.createTag({
                    businessAccountId,
                    name: tagName
                  });
                }
                await storage.assignProductToTag(product.id, tag.id);
              } catch (tagError) {
                console.error("[Excel Import] Failed to add tag:", tagError);
              }
            }
          }
          importedCount++;
        } catch (productError) {
          skippedCount++;
          errors.push(`Failed to import row: ${productError.message}`);
          console.error("[Excel Import] Failed to import row:", productError);
        }
      }
      res.json({
        success: true,
        message: `Successfully imported ${importedCount} products from Excel${skippedCount > 0 ? `, ${skippedCount} rows skipped` : ""}`,
        imported: importedCount,
        skipped: skippedCount,
        errors: errors.length > 0 ? errors.slice(0, 10) : void 0
        // Return first 10 errors
      });
    } catch (error) {
      console.error("[Excel Import] Error:", error);
      res.status(500).json({ error: error.message || "Failed to import Excel file" });
    }
  });
  app2.post("/api/settings/change-password", requireAuth, async (req, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: "Not authenticated" });
      }
      const { currentPassword, newPassword } = req.body;
      if (!currentPassword || !newPassword) {
        return res.status(400).json({ error: "Current password and new password are required" });
      }
      if (newPassword.length < 8) {
        return res.status(400).json({ error: "New password must be at least 8 characters long" });
      }
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const isValid = await verifyPassword(currentPassword, user.passwordHash);
      if (!isValid) {
        return res.status(401).json({ error: "Current password is incorrect" });
      }
      const newPasswordHash = await hashPassword(newPassword);
      await storage.updateUserPassword(userId, newPasswordHash);
      await storage.clearTempPassword(userId);
      res.json({ success: true, message: "Password changed successfully" });
    } catch (error) {
      res.status(500).json({ error: "An error occurred while changing your password. Please try again." });
    }
  });
  app2.get("/api/settings/autonomous", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const account = await storage.getBusinessAccount(businessAccountId);
      if (!account) {
        return res.status(404).json({ error: "Business account not found" });
      }
      res.json({
        autoResolutionEnabled: account.autoResolutionEnabled || "true",
        autoResolutionConfidence: account.autoResolutionConfidence || "75",
        escalationSensitivity: account.escalationSensitivity || "medium",
        humanOnlyCategories: account.humanOnlyCategories || ""
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.patch("/api/settings/autonomous", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { autoResolutionEnabled, autoResolutionConfidence, escalationSensitivity, humanOnlyCategories } = req.body;
      if (autoResolutionConfidence) {
        const confidence = Number(autoResolutionConfidence);
        if (isNaN(confidence) || confidence < 60 || confidence > 90) {
          return res.status(400).json({ error: "Confidence threshold must be between 60 and 90" });
        }
      }
      if (escalationSensitivity && !["low", "medium", "high"].includes(escalationSensitivity)) {
        return res.status(400).json({ error: "Escalation sensitivity must be 'low', 'medium', or 'high'" });
      }
      await storage.updateBusinessAccountAutonomousSettings(businessAccountId, {
        autoResolutionEnabled: autoResolutionEnabled || "true",
        autoResolutionConfidence: autoResolutionConfidence || "75",
        escalationSensitivity: escalationSensitivity || "medium",
        humanOnlyCategories: humanOnlyCategories || ""
      });
      res.json({ success: true, message: "Autonomous settings updated successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app2.get("/api/super-admin/insights", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const businessAccountId = req.query.businessAccountId;
      const insights = await storage.getBusinessAnalytics(businessAccountId);
      res.json(insights);
    } catch (error) {
      console.error("[SuperAdmin Insights] Error:", error);
      res.status(500).json({ error: "Failed to fetch business insights" });
    }
  });
  app2.get("/api/database/backup", requireAuth, requireRole("super_admin"), async (req, res) => {
    try {
      const timestamp2 = Date.now();
      const filename = `database_backup_${timestamp2}.sql`;
      const backupPath = path2.join(__dirname, "..", "tmp", filename);
      const tmpDir = path2.join(__dirname, "..", "tmp");
      if (!fs2.existsSync(tmpDir)) {
        fs2.mkdirSync(tmpDir, { recursive: true });
      }
      const databaseUrl = process.env.DATABASE_URL;
      if (!databaseUrl) {
        return res.status(500).json({ error: "Database URL not configured" });
      }
      await execAsync(`pg_dump "${databaseUrl}" > "${backupPath}"`);
      if (!fs2.existsSync(backupPath)) {
        return res.status(500).json({ error: "Failed to create backup file" });
      }
      res.setHeader("Content-Type", "application/sql");
      res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
      const fileStream = fs2.createReadStream(backupPath);
      fileStream.pipe(res);
      fileStream.on("end", () => {
        fs2.unlink(backupPath, (err) => {
          if (err) console.error("Failed to delete backup file:", err);
        });
      });
    } catch (error) {
      console.error("[Database Backup] Error:", error);
      res.status(500).json({ error: "Failed to create database backup" });
    }
  });
  app2.get("/api/insights/conversation-analysis", requireAuth, requireBusinessAccount, async (req, res) => {
    try {
      const businessAccountId = req.user?.businessAccountId;
      if (!businessAccountId) {
        return res.status(400).json({ error: "Business account not found" });
      }
      const { fromDate, toDate } = req.query;
      const openaiApiKey = await storage.getBusinessAccountOpenAIKey(businessAccountId);
      if (!openaiApiKey) {
        return res.status(400).json({
          error: "OpenAI API key not configured. Please contact SuperAdmin to set it up."
        });
      }
      const conversations2 = await storage.getConversationsByBusinessAccount(
        businessAccountId,
        fromDate,
        toDate
      );
      if (conversations2.length === 0) {
        return res.json({
          topicsOfInterest: [],
          sentiment: {
            positive: 0,
            neutral: 100,
            negative: 0,
            overall: "neutral"
          },
          commonPatterns: [],
          engagementInsights: {
            avgMessagesPerConversation: 0,
            totalConversations: 0,
            mostActiveTopics: []
          }
        });
      }
      const conversationIds = conversations2.map((c) => c.id);
      const messages2 = await storage.getMessagesByConversationIds(conversationIds);
      const conversationSummaries = conversations2.slice(0, 50).map((conv) => {
        const convMessages = messages2.filter((m) => m.conversationId === conv.id);
        return {
          title: conv.title,
          messageCount: convMessages.length,
          messages: convMessages.slice(0, 20).map((m) => ({
            role: m.role,
            content: m.content.substring(0, 500)
            // Limit message length for token efficiency
          }))
        };
      });
      const OpenAI9 = (await import("openai")).default;
      const openai = new OpenAI9({ apiKey: openaiApiKey });
      const prompt = `Analyze these customer conversations and provide insights:

${JSON.stringify(conversationSummaries, null, 2)}

Provide a comprehensive analysis with:
1. Top 5 topics users are most interested in
2. Overall sentiment breakdown (positive, neutral, negative percentages)
3. Common patterns or frequently asked questions
4. Engagement insights (what users care about most)

Format your response as JSON with this structure:
{
  "topicsOfInterest": ["topic 1", "topic 2", "topic 3", "topic 4", "topic 5"],
  "sentiment": {
    "positive": <percentage>,
    "neutral": <percentage>,
    "negative": <percentage>,
    "overall": "positive|neutral|negative"
  },
  "commonPatterns": ["pattern 1", "pattern 2", "pattern 3"],
  "engagementInsights": {
    "avgMessagesPerConversation": <number>,
    "totalConversations": ${conversations2.length},
    "mostActiveTopics": ["topic 1", "topic 2", "topic 3"]
  },
  "summary": "Brief 2-3 sentence summary of overall conversation insights"
}`;
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert data analyst specializing in customer conversation analysis. Provide insights in valid JSON format only."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1500,
        response_format: { type: "json_object" }
      });
      const analysisText = completion.choices[0].message.content || "{}";
      const analysis = JSON.parse(analysisText);
      res.json(analysis);
    } catch (error) {
      console.error("Conversation analysis error:", error);
      res.status(500).json({ error: error.message || "Failed to analyze conversations" });
    }
  });
  const httpServer = createServer(app2);
  const wss = new WebSocketServer({ noServer: true });
  function extractSessionCookie(cookieHeader) {
    if (!cookieHeader) return null;
    const cookies = cookieHeader.split(";").map((c) => c.trim());
    for (const cookie of cookies) {
      const [name, value] = cookie.split("=");
      if (name === "session") {
        return value;
      }
    }
    return null;
  }
  httpServer.on("upgrade", async (request, socket, head) => {
    const url = new URL(request.url || "", `http://${request.headers.host}`);
    if (url.pathname === "/ws/voice") {
      try {
        const businessAccountId = url.searchParams.get("businessAccountId");
        const userId = url.searchParams.get("userId");
        const conversationId = url.searchParams.get("conversationId");
        if (!businessAccountId || !userId) {
          socket.write("HTTP/1.1 400 Bad Request\r\n\r\n");
          socket.destroy();
          return;
        }
        const sessionToken = extractSessionCookie(request.headers.cookie);
        if (sessionToken) {
          const user = await validateSession(sessionToken);
          if (!user) {
            console.warn("[WebSocket] Invalid or expired session for voice connection");
            socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
            socket.destroy();
            return;
          }
          const userActiveAccountId = user.activeBusinessAccountId || user.businessAccountId;
          if (user.role !== "super_admin" && userActiveAccountId !== businessAccountId) {
            console.warn("[WebSocket] User does not have access to business account:", {
              userId: user.id,
              userBusinessAccountId: user.businessAccountId,
              activeBusinessAccountId: userActiveAccountId,
              requestedBusinessAccountId: businessAccountId
            });
            socket.write("HTTP/1.1 403 Forbidden\r\n\r\n");
            socket.destroy();
            return;
          }
          const isWidgetId = userId.startsWith("widget_");
          if (user.role !== "super_admin" && user.id !== userId && !isWidgetId) {
            console.warn("[WebSocket] User ID mismatch:", {
              authenticatedUserId: user.id,
              requestedUserId: userId
            });
            socket.write("HTTP/1.1 403 Forbidden\r\n\r\n");
            socket.destroy();
            return;
          }
          if (isWidgetId) {
            const businessAccount = await storage.getBusinessAccount(businessAccountId);
            if (!businessAccount || !businessAccount.voiceModeEnabled) {
              console.warn("[WebSocket] Voice mode not enabled for business account:", businessAccountId);
              socket.write("HTTP/1.1 403 Forbidden\r\n\r\n");
              socket.destroy();
              return;
            }
          }
          console.log("[WebSocket] Voice connection authenticated:", {
            userId: isWidgetId ? userId : user.id,
            businessAccountId,
            role: user.role,
            isWidget: isWidgetId
          });
        } else {
          if (!userId.startsWith("widget_")) {
            console.warn("[WebSocket] Anonymous connection attempted with non-widget user ID:", userId);
            socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
            socket.destroy();
            return;
          }
          const businessAccount = await storage.getBusinessAccount(businessAccountId);
          if (!businessAccount) {
            console.warn("[WebSocket] Business account not found:", businessAccountId);
            socket.write("HTTP/1.1 404 Not Found\r\n\r\n");
            socket.destroy();
            return;
          }
          if (!businessAccount.voiceModeEnabled) {
            console.warn("[WebSocket] Voice mode not enabled for business account:", businessAccountId);
            socket.write("HTTP/1.1 403 Forbidden\r\n\r\n");
            socket.destroy();
            return;
          }
          console.log("[WebSocket] Anonymous widget voice connection:", {
            userId,
            businessAccountId
          });
        }
        wss.handleUpgrade(request, socket, head, (ws2) => {
          console.log("[WebSocket] Voice connection established");
          realtimeVoiceService.handleConnection(ws2, businessAccountId, userId, conversationId || void 0);
        });
      } catch (error) {
        console.error("[WebSocket] Upgrade error:", error);
        socket.write("HTTP/1.1 500 Internal Server Error\r\n\r\n");
        socket.destroy();
      }
    } else {
      socket.destroy();
    }
  });
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs3 from "fs";
import path4 from "path";
import { fileURLToPath as fileURLToPath2 } from "url";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path3 from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      ),
      await import("@replit/vite-plugin-dev-banner").then(
        (m) => m.devBanner()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path3.resolve(import.meta.dirname, "client", "src"),
      "@shared": path3.resolve(import.meta.dirname, "shared"),
      "@assets": path3.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path3.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path3.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var __dirname2 = import.meta.dirname || path4.dirname(fileURLToPath2(import.meta.url));
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  const publicPath = path4.resolve(__dirname2, "..", "public");
  app2.use(express.static(publicPath));
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path4.resolve(
        __dirname2,
        "..",
        "client",
        "index.html"
      );
      let template = await fs3.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path4.resolve(__dirname2, "public");
  if (!fs3.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path4.resolve(distPath, "index.html"));
  });
}

// server/init.ts
init_storage();
async function initializeDatabase() {
  try {
    const superadmins = await storage.getSuperadmins();
    if (superadmins.length === 0) {
      console.log("[INIT] No superadmin found. Creating default superadmin account...");
      const username = process.env.SUPERADMIN_USERNAME || "admin";
      const password = process.env.SUPERADMIN_PASSWORD || "admin123";
      const passwordHash = await hashPassword(password);
      await storage.createUser({
        username,
        passwordHash,
        role: "super_admin",
        businessAccountId: null
      });
      console.log(`[INIT] \u2713 Default superadmin created with username: ${username}`);
      console.log(`[INIT] \u26A0\uFE0F  Please log in and change the password immediately!`);
      if (!process.env.SUPERADMIN_USERNAME || !process.env.SUPERADMIN_PASSWORD) {
        console.log("[INIT] \u26A0\uFE0F  Using default credentials. Set SUPERADMIN_USERNAME and SUPERADMIN_PASSWORD environment variables for better security.");
      }
    } else {
      console.log(`[INIT] \u2713 Found ${superadmins.length} superadmin account(s)`);
    }
  } catch (error) {
    console.error("[INIT] Error initializing database:", error);
    throw error;
  }
}

// server/index.ts
init_shopifySyncScheduler();
var app = express2();
var COOKIE_SECRET = process.env.COOKIE_SECRET || (() => {
  const randomSecret = crypto3.randomBytes(32).toString("hex");
  if (process.env.NODE_ENV === "production") {
    throw new Error("COOKIE_SECRET environment variable must be set in production");
  }
  console.warn("[Security] Using randomly generated cookie secret. Set COOKIE_SECRET env var for production.");
  return randomSecret;
})();
app.use((req, res, next) => {
  const isWidgetRoute = req.path.startsWith("/widget") || req.path.startsWith("/api/chat/widget") || req.path === "/api/widget-settings/public";
  if (isWidgetRoute) {
    res.setHeader("Access-Control-Allow-Origin", req.headers.origin || "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  } else {
    const origin = req.headers.origin;
    const allowedOrigins = [
      process.env.REPLIT_DEV_DOMAIN ? `https://${process.env.REPLIT_DEV_DOMAIN}` : null,
      process.env.REPL_SLUG ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co` : null,
      "http://localhost:5000",
      "http://localhost:5173"
    ].filter(Boolean);
    if (!origin || allowedOrigins.includes(origin)) {
      res.setHeader("Access-Control-Allow-Origin", origin || "*");
      res.setHeader("Access-Control-Allow-Credentials", "true");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, Cookie");
    }
  }
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});
app.use(express2.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express2.urlencoded({ extended: false }));
app.use(cookieParser(COOKIE_SECRET));
app.use((req, res, next) => {
  const start = Date.now();
  const path5 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path5.startsWith("/api")) {
      let logLine = `${req.method} ${path5} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  if (!process.env.ENCRYPTION_KEY) {
    console.error("[Security] CRITICAL ERROR: ENCRYPTION_KEY environment variable is not set.");
    console.error("[Security] This is REQUIRED for secure credential storage in production.");
    console.error("[Security] Please set a strong encryption key (min 32 characters) in your environment variables.");
    if (process.env.NODE_ENV === "production") {
      throw new Error("ENCRYPTION_KEY must be set in production for secure credential storage");
    } else {
      console.warn("[Security] WARNING: Running in development without ENCRYPTION_KEY. LeadSquared and other integrations requiring encryption will fail.");
    }
  } else if (process.env.ENCRYPTION_KEY.length < 32) {
    console.error("[Security] CRITICAL ERROR: ENCRYPTION_KEY must be at least 32 characters long.");
    throw new Error(`ENCRYPTION_KEY is too short (${process.env.ENCRYPTION_KEY.length} chars). Minimum: 32 characters.`);
  } else {
    console.log("[Security] \u2713 ENCRYPTION_KEY validated successfully");
  }
  await initializeDatabase();
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
    shopifySyncScheduler.start();
  });
})();
