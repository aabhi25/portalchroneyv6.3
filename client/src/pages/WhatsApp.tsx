import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MessageCircle, Settings, Users, Copy, Check, Phone, Mail, User, FileText, Image, Download, ExternalLink, MessagesSquare, ArrowLeft, Loader2, CheckCircle, XCircle, Plus, Trash2 } from "lucide-react";
import { format } from "date-fns";

// Helper to parse UTC timestamps correctly
// PostgreSQL returns timestamps without timezone info, so we need to ensure they're interpreted as UTC
const parseUTCDate = (dateString: string | Date): Date => {
  if (dateString instanceof Date) return dateString;
  // If the string doesn't end with Z, append it to indicate UTC
  const utcString = dateString.endsWith('Z') ? dateString : dateString + 'Z';
  return new Date(utcString);
};
import { SidebarTrigger } from "@/components/ui/sidebar";

interface WhatsappSettings {
  msg91AuthKey: string | null;
  whatsappNumber: string | null;
  extractionFields: string[];
  customPrompt: string | null;
  autoSyncToLeadsquared: boolean;
  webhookSecret: string | null;
  leadCaptureEnabled: boolean;
  requireName: boolean;
  requirePhone: boolean;
  requireEmail: boolean;
  minFieldsRequired: number;
  autoReplyEnabled: boolean;
  msg91IntegratedNumberId: string;
}

interface WhatsappLead {
  id: string;
  senderPhone: string | null;
  senderName: string | null;
  customerName: string | null;
  customerPhone: string | null;
  customerEmail: string | null;
  loanAmount: string | null;
  loanType: string | null;
  address: string | null;
  notes: string | null;
  rawMessage: string | null;
  extractedData: Record<string, any> | null;
  status: string;
  receivedAt: string;
  createdAt: string;
  direction: 'incoming' | 'outgoing' | null;
  attachments?: WhatsappAttachment[];
}

interface WhatsappAttachment {
  id: string;
  fileName: string | null;
  fileType: string | null;
  mimeType: string | null;
  fileSize: number | null;
  filePath: string | null;
  caption: string | null;
}

interface ConversationSummary {
  sender_phone: string;
  sender_name: string | null;
  message_count: number;
  last_message_at: string;
  first_message_at: string;
}

interface LeadField {
  id: string;
  fieldKey: string;
  fieldLabel: string;
  fieldType: string;
  isRequired: boolean;
  isDefault: boolean;
  isEnabled: boolean;
  displayOrder: number;
}

export default function WhatsApp() {
  const [location, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);
  const [selectedLead, setSelectedLead] = useState<WhatsappLead | null>(null);
  const [leadDetailOpen, setLeadDetailOpen] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const { toast } = useToast();

  const currentPage = location.includes("whatsapp-conversations") 
    ? "conversations" 
    : location.includes("whatsapp-lead-capture-settings")
    ? "lead-capture-settings"
    : location.includes("whatsapp-leads") 
    ? "leads" 
    : "settings";

  const [msg91AuthKey, setMsg91AuthKey] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [customPrompt, setCustomPrompt] = useState("");
  const [autoSync, setAutoSync] = useState(false);
  const [leadCaptureEnabled, setLeadCaptureEnabled] = useState(true);
  const [requireName, setRequireName] = useState(false);
  const [requirePhone, setRequirePhone] = useState(false);
  const [requireEmail, setRequireEmail] = useState(false);
  const [autoReplyEnabled, setAutoReplyEnabled] = useState(false);
  const [msg91IntegratedNumberId, setMsg91IntegratedNumberId] = useState("");

  const { data: settingsData, isLoading: settingsLoading } = useQuery({
    queryKey: ["/api/whatsapp/settings"],
    queryFn: async () => {
      const res = await fetch("/api/whatsapp/settings", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch settings");
      return res.json() as Promise<{ settings: WhatsappSettings; webhookUrl: string; webhookSecret?: string }>;
    },
  });

  const { data: leadsData, isLoading: leadsLoading } = useQuery({
    queryKey: ["/api/whatsapp/leads"],
    queryFn: async () => {
      const res = await fetch("/api/whatsapp/leads", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch leads");
      return res.json() as Promise<{ leads: WhatsappLead[]; total: number }>;
    },
  });

  const { data: leadDetailData } = useQuery({
    queryKey: ["/api/whatsapp/leads", selectedLead?.id],
    queryFn: async () => {
      if (!selectedLead?.id) return null;
      const res = await fetch(`/api/whatsapp/leads/${selectedLead.id}`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch lead details");
      return res.json() as Promise<{ lead: WhatsappLead; attachments: WhatsappAttachment[] }>;
    },
    enabled: !!selectedLead?.id,
  });

  const { data: conversationsData, isLoading: conversationsLoading } = useQuery({
    queryKey: ["/api/whatsapp/conversations"],
    queryFn: async () => {
      const res = await fetch("/api/whatsapp/conversations", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch conversations");
      return res.json() as Promise<{ conversations: ConversationSummary[]; total: number }>;
    },
  });

  const { data: conversationMessagesData, isLoading: messagesLoading } = useQuery({
    queryKey: ["/api/whatsapp/conversations", selectedConversation],
    queryFn: async () => {
      if (!selectedConversation) return null;
      const res = await fetch(`/api/whatsapp/conversations/${encodeURIComponent(selectedConversation)}`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch conversation messages");
      return res.json() as Promise<{ messages: WhatsappLead[]; senderName: string | null }>;
    },
    enabled: !!selectedConversation,
  });

  // Lead Fields Query
  const { data: leadFieldsData, isLoading: leadFieldsLoading } = useQuery({
    queryKey: ["/api/whatsapp/lead-fields"],
    queryFn: async () => {
      const res = await fetch("/api/whatsapp/lead-fields", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch lead fields");
      return res.json() as Promise<{ fields: LeadField[] }>;
    },
  });

  // State for add/edit field dialog
  const [showAddFieldDialog, setShowAddFieldDialog] = useState(false);
  const [newFieldLabel, setNewFieldLabel] = useState("");
  const [newFieldType, setNewFieldType] = useState("text");

  const updateSettingsMutation = useMutation({
    mutationFn: async (data: Partial<WhatsappSettings>) => {
      return await apiRequest("PUT", "/api/whatsapp/settings", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/whatsapp/settings"] });
      toast({
        title: "Settings saved",
        description: "WhatsApp settings have been updated successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to save settings",
        variant: "destructive",
      });
    },
  });

  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const testConnectionMutation = useMutation({
    mutationFn: async () => {
      setTestResult(null);
      const res = await fetch("/api/whatsapp/test-connection", {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Connection test failed" }));
        throw new Error(errorData.message || errorData.error || "Connection test failed");
      }
      return res.json() as Promise<{ success: boolean; message: string }>;
    },
    onSuccess: (data) => {
      setTestResult(data);
      toast({
        title: data.success ? "Connection Successful" : "Connection Failed",
        description: data.message,
        variant: data.success ? "default" : "destructive",
      });
    },
    onError: (error: any) => {
      setTestResult({ success: false, message: error.message || "Test failed" });
      toast({
        title: "Error",
        description: error.message || "Failed to test connection",
        variant: "destructive",
      });
    },
  });

  // Lead Field Mutations
  const createFieldMutation = useMutation({
    mutationFn: async (data: { fieldKey: string; fieldLabel: string; fieldType: string }) => {
      return await apiRequest("POST", "/api/whatsapp/lead-fields", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/whatsapp/lead-fields"] });
      setShowAddFieldDialog(false);
      setNewFieldLabel("");
      setNewFieldType("text");
      toast({ title: "Field added", description: "New lead field has been created." });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to create field", variant: "destructive" });
    },
  });

  const updateFieldMutation = useMutation({
    mutationFn: async ({ fieldId, ...data }: { fieldId: string; isEnabled?: boolean; isRequired?: boolean }) => {
      return await apiRequest("PUT", `/api/whatsapp/lead-fields/${fieldId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/whatsapp/lead-fields"] });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to update field", variant: "destructive" });
    },
  });

  const deleteFieldMutation = useMutation({
    mutationFn: async (fieldId: string) => {
      return await apiRequest("DELETE", `/api/whatsapp/lead-fields/${fieldId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/whatsapp/lead-fields"] });
      toast({ title: "Field deleted", description: "Lead field has been removed." });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to delete field", variant: "destructive" });
    },
  });

  // Initialize form state from settings data
  useEffect(() => {
    if (settingsData?.settings) {
      const settings = settingsData.settings;
      setAutoSync(settings.autoSyncToLeadsquared ?? false);
      setLeadCaptureEnabled(settings.leadCaptureEnabled ?? true);
      setRequireName(settings.requireName ?? false);
      setRequirePhone(settings.requirePhone ?? false);
      setRequireEmail(settings.requireEmail ?? false);
      setAutoReplyEnabled(settings.autoReplyEnabled ?? false);
      setMsg91IntegratedNumberId(settings.msg91IntegratedNumberId ?? "");
    }
  }, [settingsData]);

  const handleSaveSettings = () => {
    updateSettingsMutation.mutate({
      msg91AuthKey: msg91AuthKey || settingsData?.settings.msg91AuthKey,
      whatsappNumber: whatsappNumber || settingsData?.settings.whatsappNumber,
      customPrompt: customPrompt || settingsData?.settings.customPrompt,
      autoSyncToLeadsquared: autoSync,
      leadCaptureEnabled,
      requireName,
      requirePhone,
      requireEmail,
      minFieldsRequired: 1, // Hardcoded to 1 - not user configurable
      autoReplyEnabled,
      msg91IntegratedNumberId,
    });
  };

  const handleCopyWebhook = () => {
    if (settingsData?.webhookUrl) {
      const fullUrl = settingsData.settings?.webhookSecret 
        ? `${settingsData.webhookUrl}?secret=${settingsData.settings.webhookSecret}`
        : settingsData.webhookUrl;
      navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Copied",
        description: "Webhook URL copied to clipboard",
      });
    }
  };

  const handleViewLead = (lead: WhatsappLead) => {
    setSelectedLead(lead);
    setLeadDetailOpen(true);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      new: "default",
      processing: "secondary",
      completed: "outline",
      rejected: "destructive",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  const pageTitle = currentPage === "conversations" 
    ? "WhatsApp Conversations" 
    : currentPage === "leads" 
    ? "WhatsApp Leads" 
    : currentPage === "lead-capture-settings"
    ? "WA Lead Capture Settings"
    : "WhatsApp Settings";

  const pageIcon = currentPage === "conversations" 
    ? <MessagesSquare className="h-6 w-6 text-green-600" />
    : currentPage === "leads" 
    ? <Users className="h-6 w-6 text-green-600" />
    : currentPage === "lead-capture-settings"
    ? <Settings className="h-6 w-6 text-green-600" />
    : <Settings className="h-6 w-6 text-green-600" />;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-4 py-3 flex items-center gap-4">
        <SidebarTrigger />
        <div className="flex items-center gap-2">
          {pageIcon}
          <h1 className="text-xl font-semibold">{pageTitle}</h1>
        </div>
      </header>

      <div className="p-6">
        {currentPage === "settings" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Webhook URL</CardTitle>
                  <CardDescription>
                    Copy this URL and configure it in your MSG91 dashboard to receive WhatsApp messages.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Input
                      value={settingsData?.settings?.webhookSecret 
                        ? `${settingsData.webhookUrl}?secret=${settingsData.settings.webhookSecret}`
                        : (settingsData?.webhookUrl || "Loading...")}
                      readOnly
                      className="font-mono text-sm"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleCopyWebhook}
                      disabled={!settingsData?.webhookUrl}
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    In MSG91: Go to WhatsApp → Webhook (New) → Add this URL (includes security token)
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>MSG91 Settings</CardTitle>
                  <CardDescription>
                    Configure your MSG91 credentials for receiving and processing WhatsApp messages.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="authKey">MSG91 Auth Key</Label>
                      <Input
                        id="authKey"
                        type="password"
                        placeholder={settingsData?.settings.msg91AuthKey ? "••••••••" : "Enter your MSG91 auth key"}
                        value={msg91AuthKey}
                        onChange={(e) => setMsg91AuthKey(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                      <Input
                        id="whatsappNumber"
                        placeholder={settingsData?.settings.whatsappNumber || "+1234567890"}
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customPrompt">Custom Extraction Prompt (Optional)</Label>
                    <Textarea
                      id="customPrompt"
                      placeholder="Override the default AI prompt for extracting lead information..."
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      rows={4}
                    />
                    <p className="text-xs text-gray-500">
                      Leave empty to use the default extraction prompt that handles name, phone, email, loan amount, and address.
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="space-y-0.5">
                      <Label>Auto-sync to LeadSquared</Label>
                      <p className="text-sm text-gray-500">
                        Automatically push captured leads to LeadSquared CRM
                      </p>
                    </div>
                    <Switch
                      checked={autoSync}
                      onCheckedChange={setAutoSync}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI Auto-Reply</CardTitle>
                  <CardDescription>
                    Enable AI to automatically respond to incoming WhatsApp messages using your business context and knowledge base.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable AI Auto-Reply</Label>
                      <p className="text-sm text-gray-500">
                        AI will respond to every incoming message using your training data
                      </p>
                    </div>
                    <Switch
                      checked={autoReplyEnabled}
                      onCheckedChange={setAutoReplyEnabled}
                    />
                  </div>

                  {autoReplyEnabled && (
                    <div className="space-y-2">
                      <Label htmlFor="integratedNumberId">MSG91 Integrated Number ID</Label>
                      <Input
                        id="integratedNumberId"
                        placeholder="Enter your MSG91 Integrated Number ID"
                        value={msg91IntegratedNumberId}
                        onChange={(e) => setMsg91IntegratedNumberId(e.target.value)}
                      />
                      <p className="text-sm text-gray-500">
                        Find this in your MSG91 dashboard under WhatsApp &gt; Integrated Numbers
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex gap-3 items-center">
                    <Button
                      onClick={handleSaveSettings}
                      disabled={updateSettingsMutation.isPending}
                    >
                      {updateSettingsMutation.isPending ? "Saving..." : "Save Settings"}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => testConnectionMutation.mutate()}
                      disabled={testConnectionMutation.isPending || !settingsData?.settings.msg91AuthKey}
                    >
                      {testConnectionMutation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Testing...
                        </>
                      ) : (
                        "Test Connection"
                      )}
                    </Button>
                    {testResult && (
                      <div className={`flex items-center gap-1 text-sm ${testResult.success ? 'text-green-600' : 'text-red-600'}`}>
                        {testResult.success ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                        <span>{testResult.success ? 'Connected' : 'Failed'}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>How It Works</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                    <li>Salesman sends customer details via WhatsApp to your business number</li>
                    <li>MSG91 forwards the message to your webhook URL</li>
                    <li>AI extracts customer information (name, phone, email, loan details)</li>
                    <li>Lead is stored in your dashboard with any attached documents</li>
                    <li>Optionally synced to LeadSquared for follow-up</li>
                  </ol>
                </CardContent>
              </Card>
            </div>
        )}

        {currentPage === "conversations" && (
          selectedConversation ? (
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedConversation(null)}
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-green-600" />
                        {conversationMessagesData?.senderName || selectedConversation}
                      </CardTitle>
                      <CardDescription>
                        {conversationMessagesData?.senderName ? selectedConversation : "Message history"}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {messagesLoading ? (
                    <div className="text-center py-8 text-gray-500">Loading messages...</div>
                  ) : !conversationMessagesData?.messages.length ? (
                    <div className="text-center py-8 text-gray-500">No messages found</div>
                  ) : (
                    <div className="space-y-4 max-h-[600px] overflow-y-auto">
                      {conversationMessagesData.messages.map((msg) => {
                        const isOutgoing = msg.direction === 'outgoing';
                        return (
                          <div
                            key={msg.id}
                            className={`p-4 rounded-lg border max-w-[85%] ${
                              isOutgoing 
                                ? 'ml-auto bg-green-50 border-green-200' 
                                : 'mr-auto bg-gray-50 border-gray-200'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2 gap-2">
                              <span className="text-xs text-gray-500">
                                {format(parseUTCDate(msg.receivedAt), "MMM d, yyyy 'at' h:mm a")}
                              </span>
                              <div className="flex items-center gap-2">
                                <Badge variant={isOutgoing ? "default" : "secondary"} className={isOutgoing ? "bg-green-600" : ""}>
                                  {isOutgoing ? 'Sent' : 'Received'}
                                </Badge>
                                {msg.status && msg.status !== 'new' && msg.status !== 'message_only' && (
                                  <Badge variant={msg.status === "completed" ? "default" : "secondary"}>
                                    {msg.status}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            {/* Display attachments (images/documents) */}
                            {msg.attachments && msg.attachments.length > 0 && (
                              <div className="space-y-2 mb-2">
                                {msg.attachments.map((att) => (
                                  <div key={att.id}>
                                    {att.fileType === 'image' && att.filePath && (
                                      <a href={att.filePath} target="_blank" rel="noopener noreferrer">
                                        <img 
                                          src={att.filePath} 
                                          alt={att.caption || att.fileName || 'Image'} 
                                          className="max-w-full max-h-64 rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                                        />
                                      </a>
                                    )}
                                    {att.fileType !== 'image' && att.filePath && (
                                      <a 
                                        href={att.filePath} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 p-2 bg-white rounded border hover:bg-gray-50"
                                      >
                                        <FileText className="h-5 w-5 text-blue-600" />
                                        <span className="text-sm text-blue-600 underline">
                                          {att.fileName || 'Download file'}
                                        </span>
                                      </a>
                                    )}
                                    {att.caption && (
                                      <p className="text-xs text-gray-500 mt-1">{att.caption}</p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                            {msg.rawMessage && (
                              <p className="text-sm whitespace-pre-wrap">{msg.rawMessage}</p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Conversations</CardTitle>
                  <CardDescription>
                    View message history from WhatsApp conversations (view-only)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {conversationsLoading ? (
                    <div className="text-center py-8 text-gray-500">Loading conversations...</div>
                  ) : !conversationsData?.conversations.length ? (
                    <div className="text-center py-8 text-gray-500">
                      <MessagesSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No conversations yet</p>
                      <p className="text-sm">Received WhatsApp messages will appear here.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {conversationsData.conversations.map((conversation) => (
                        <div
                          key={conversation.sender_phone}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                          onClick={() => setSelectedConversation(conversation.sender_phone)}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                              <Phone className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium">
                                {conversation.sender_name || conversation.sender_phone}
                              </p>
                              {conversation.sender_name && (
                                <p className="text-sm text-gray-500">{conversation.sender_phone}</p>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary">{conversation.message_count} messages</Badge>
                            <p className="text-xs text-gray-500 mt-1">
                              Last: {format(parseUTCDate(conversation.last_message_at), "MMM d, h:mm a")}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
          )
        )}

        {currentPage === "leads" && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>WhatsApp Leads</CardTitle>
                <CardDescription>
                  Leads captured from WhatsApp messages with AI-extracted information
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setLocation("/admin/whatsapp-lead-capture-settings")}
                title="WA Lead Capture Settings"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </CardHeader>
              <CardContent>
                {leadsLoading ? (
                  <div className="text-center py-8 text-gray-500">Loading leads...</div>
                ) : !leadsData?.leads.length ? (
                  <div className="text-center py-8 text-gray-500">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No leads captured yet</p>
                    <p className="text-sm">When salesmen send messages to your WhatsApp number, leads will appear here.</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Received</TableHead>
                        <TableHead>Customer</TableHead>
                        {leadFieldsData?.fields.filter(f => f.isEnabled && f.fieldKey !== 'customer_name').map(field => (
                          <TableHead key={field.id}>{field.fieldLabel}</TableHead>
                        ))}
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {leadsData.leads.map((lead) => (
                        <TableRow key={lead.id}>
                          <TableCell className="text-sm text-gray-500">
                            {format(parseUTCDate(lead.receivedAt), "MMM d, h:mm a")}
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">{lead.customerName || "—"}</div>
                            <div className="text-sm text-gray-500">
                              From: {lead.senderPhone}
                            </div>
                          </TableCell>
                          {leadFieldsData?.fields.filter(f => f.isEnabled && f.fieldKey !== 'customer_name').map(field => {
                            let value: any = null;
                            
                            if (field.fieldKey === 'customer_phone') {
                              value = lead.customerPhone;
                            } else if (field.fieldKey === 'customer_email') {
                              value = lead.customerEmail;
                            } else if (field.fieldKey === 'loan_amount') {
                              value = lead.loanAmount ? `₹${Number(lead.loanAmount).toLocaleString()}` : null;
                            } else if (lead.extractedData && lead.extractedData[field.fieldKey]) {
                              value = lead.extractedData[field.fieldKey];
                              if (field.fieldType === 'currency' && value) {
                                value = `₹${Number(value).toLocaleString()}`;
                              }
                            }
                            
                            return (
                              <TableCell key={field.id}>{value || "—"}</TableCell>
                            );
                          })}
                          <TableCell>{getStatusBadge(lead.status)}</TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewLead(lead)}
                            >
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
            </CardContent>
          </Card>
        )}

        {currentPage === "lead-capture-settings" && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setLocation("/admin/whatsapp-leads")}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <CardTitle>WA Lead Capture Settings</CardTitle>
                  <CardDescription>
                    Configure which fields to extract from incoming WhatsApp messages. Enable or disable fields, and add custom fields for your business needs.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5">
                  <Label className="text-base">Enable Lead Capture</Label>
                  <p className="text-sm text-gray-500">
                    Automatically create leads from extracted message data
                  </p>
                </div>
                <Switch
                  checked={leadCaptureEnabled}
                  onCheckedChange={(checked) => {
                    setLeadCaptureEnabled(checked);
                    updateSettingsMutation.mutate({ leadCaptureEnabled: checked });
                  }}
                />
              </div>

              {leadCaptureEnabled && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">Lead Fields</h3>
                    <Button
                      size="sm"
                      onClick={() => setShowAddFieldDialog(true)}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Custom Field
                    </Button>
                  </div>
                  
                  {leadFieldsLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin" />
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {leadFieldsData?.fields.map((field) => (
                        <div key={field.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <Switch
                              checked={field.isEnabled}
                              onCheckedChange={(checked) => {
                                updateFieldMutation.mutate({ fieldId: field.id, isEnabled: checked });
                              }}
                            />
                            <div className="space-y-0.5">
                              <Label className="text-base">{field.fieldLabel}</Label>
                              <p className="text-xs text-gray-500">
                                Type: {field.fieldType} {field.isDefault && "(default field)"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {!field.isDefault && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                onClick={() => deleteFieldMutation.mutate(field.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </CardContent>
          </Card>
        )}

        <Dialog open={showAddFieldDialog} onOpenChange={setShowAddFieldDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Custom Field</DialogTitle>
              <DialogDescription>
                Create a new field to extract from WhatsApp messages. The AI will attempt to find this information in incoming messages.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Field Label</Label>
                <Input
                  placeholder="e.g., Course Name, Product Interest, Budget"
                  value={newFieldLabel}
                  onChange={(e) => setNewFieldLabel(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Field Type</Label>
                <select
                  className="w-full p-2 border rounded-md"
                  value={newFieldType}
                  onChange={(e) => setNewFieldType(e.target.value)}
                >
                  <option value="text">Text</option>
                  <option value="number">Number</option>
                  <option value="currency">Currency (₹)</option>
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowAddFieldDialog(false)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  if (newFieldLabel.trim()) {
                    createFieldMutation.mutate({
                      fieldKey: newFieldLabel.toLowerCase().replace(/\s+/g, "_"),
                      fieldLabel: newFieldLabel.trim(),
                      fieldType: newFieldType,
                    });
                  }
                }}
                disabled={!newFieldLabel.trim() || createFieldMutation.isPending}
              >
                {createFieldMutation.isPending ? "Adding..." : "Add Field"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Dialog open={leadDetailOpen} onOpenChange={setLeadDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-green-600" />
              Lead Details
            </DialogTitle>
            <DialogDescription>
              {selectedLead && format(parseUTCDate(selectedLead.receivedAt), "MMMM d, yyyy 'at' h:mm a")}
            </DialogDescription>
          </DialogHeader>

          {leadDetailData?.lead && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-xs text-gray-500">Customer Name</Label>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span>{leadDetailData.lead.customerName || "Not provided"}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-gray-500">Customer Phone</Label>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span>{leadDetailData.lead.customerPhone || "Not provided"}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-gray-500">Customer Email</Label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>{leadDetailData.lead.customerEmail || "Not provided"}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-gray-500">Sender Phone</Label>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span>{leadDetailData.lead.senderPhone || "Unknown"}</span>
                  </div>
                </div>
              </div>

              {(leadDetailData.lead.loanAmount || leadDetailData.lead.loanType) && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <Label className="text-xs text-gray-500">Loan Details</Label>
                  <div className="flex items-center gap-4 mt-1">
                    {leadDetailData.lead.loanAmount && (
                      <span className="font-semibold text-lg">
                        ₹{Number(leadDetailData.lead.loanAmount).toLocaleString()}
                      </span>
                    )}
                    {leadDetailData.lead.loanType && (
                      <Badge variant="outline">{leadDetailData.lead.loanType}</Badge>
                    )}
                  </div>
                </div>
              )}

              {leadDetailData.lead.address && (
                <div className="space-y-1">
                  <Label className="text-xs text-gray-500">Address</Label>
                  <p className="text-sm">{leadDetailData.lead.address}</p>
                </div>
              )}

              {leadDetailData.lead.rawMessage && (
                <div className="space-y-1">
                  <Label className="text-xs text-gray-500">Original Message</Label>
                  <div className="p-3 bg-gray-50 rounded-lg text-sm whitespace-pre-wrap">
                    {leadDetailData.lead.rawMessage}
                  </div>
                </div>
              )}

              {leadDetailData.attachments && leadDetailData.attachments.length > 0 && (
                <div className="space-y-2">
                  <Label className="text-xs text-gray-500">Attachments</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {leadDetailData.attachments.map((attachment) => (
                      <div
                        key={attachment.id}
                        className="flex items-center gap-2 p-2 border rounded-lg"
                      >
                        {attachment.fileType === "image" ? (
                          <Image className="h-4 w-4 text-blue-500" />
                        ) : (
                          <FileText className="h-4 w-4 text-red-500" />
                        )}
                        <span className="text-sm truncate flex-1">
                          {attachment.fileName || "Attachment"}
                        </span>
                        {attachment.filePath && (
                          <a
                            href={attachment.filePath}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:text-blue-700"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
