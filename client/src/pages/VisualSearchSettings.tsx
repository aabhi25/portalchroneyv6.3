import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Loader2, Eye, SlidersHorizontal, Sparkles, Database, ChevronRight, Cpu, CloudCog, Check } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface WidgetSettings {
  clipSimilarityThreshold?: string;
  attributeSimilarityThreshold?: string;
  perfectMatchThreshold?: string;
  verySimilarThreshold?: string;
  somewhatSimilarThreshold?: string;
  backgroundRemovalEnabled?: string;
  visualSearchModel?: string;
  googleVisionWarehouseCorpusId?: string;
  googleVisionWarehouseIndexId?: string;
  googleVisionWarehouseEndpointId?: string;
  googleVisionWarehouseCredentialsConfigured?: boolean;
  googleVisionWarehouseProjectNumber?: string;
}

export default function VisualSearchSettings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  
  const [clipThreshold, setClipThreshold] = useState(45);
  const [attributeThreshold, setAttributeThreshold] = useState(60);
  const [perfectMatchThreshold, setPerfectMatchThreshold] = useState(96);
  const [verySimilarThreshold, setVerySimilarThreshold] = useState(85);
  const [somewhatSimilarThreshold, setSomewhatSimilarThreshold] = useState(70);
  const [visualSearchModel, setVisualSearchModel] = useState<string>("google_vision_warehouse");
  const [corpusId, setCorpusId] = useState("");
  const [indexId, setIndexId] = useState("");
  const [endpointId, setEndpointId] = useState("");
  const [projectNumber, setProjectNumber] = useState("");
  const [isDeploying, setIsDeploying] = useState(false);
  const [isUndeploying, setIsUndeploying] = useState(false);
  const [endpointStatus, setEndpointStatus] = useState<{ state: string; isDeployed: boolean } | null>(null);
  const [credentialsJson, setCredentialsJson] = useState("");
  const [credentialsConfigured, setCredentialsConfigured] = useState(false);
  const [isSavingCredentials, setIsSavingCredentials] = useState(false);
  const [isTestingCredentials, setIsTestingCredentials] = useState(false);
  const [isSavingConfig, setIsSavingConfig] = useState(false);

  const { data: widgetSettings, isLoading: settingsLoading } = useQuery<WidgetSettings>({
    queryKey: ['/api/widget-settings'],
    queryFn: async () => {
      const response = await fetch('/api/widget-settings', { credentials: 'include' });
      if (!response.ok) throw new Error('Failed to fetch settings');
      return response.json();
    }
  });

  useEffect(() => {
    if (widgetSettings) {
      if (widgetSettings.clipSimilarityThreshold) {
        setClipThreshold(parseInt(widgetSettings.clipSimilarityThreshold));
      }
      if (widgetSettings.attributeSimilarityThreshold) {
        setAttributeThreshold(parseInt(widgetSettings.attributeSimilarityThreshold));
      }
      if (widgetSettings.perfectMatchThreshold) {
        setPerfectMatchThreshold(parseInt(widgetSettings.perfectMatchThreshold));
      }
      if (widgetSettings.verySimilarThreshold) {
        setVerySimilarThreshold(parseInt(widgetSettings.verySimilarThreshold));
      }
      if (widgetSettings.somewhatSimilarThreshold) {
        setSomewhatSimilarThreshold(parseInt(widgetSettings.somewhatSimilarThreshold));
      }
      if (widgetSettings.visualSearchModel) {
        setVisualSearchModel(widgetSettings.visualSearchModel);
      }
      if (widgetSettings.googleVisionWarehouseCorpusId) {
        setCorpusId(widgetSettings.googleVisionWarehouseCorpusId);
      }
      if (widgetSettings.googleVisionWarehouseIndexId) {
        setIndexId(widgetSettings.googleVisionWarehouseIndexId);
      }
      if (widgetSettings.googleVisionWarehouseEndpointId) {
        setEndpointId(widgetSettings.googleVisionWarehouseEndpointId);
      }
      if (widgetSettings.googleVisionWarehouseProjectNumber) {
        setProjectNumber(widgetSettings.googleVisionWarehouseProjectNumber);
      }
      if (widgetSettings.googleVisionWarehouseCredentialsConfigured) {
        setCredentialsConfigured(true);
      }
    }
  }, [widgetSettings]);

  const handleSaveCredentials = async () => {
    if (!credentialsJson.trim()) {
      toast({
        title: "Missing Credentials",
        description: "Please paste your service account JSON.",
        variant: "destructive"
      });
      return;
    }

    setIsSavingCredentials(true);
    try {
      const response = await fetch('/api/vision-warehouse/credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ credentials: credentialsJson })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to save credentials');
      }

      const result = await response.json();
      setCredentialsConfigured(true);
      setCredentialsJson(""); // Clear after saving for security
      queryClient.invalidateQueries({ queryKey: ['/api/widget-settings'] });

      toast({
        title: "Credentials Saved",
        description: `Connected to project: ${result.projectId}`
      });
    } catch (error: any) {
      toast({
        title: "Failed to Save",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsSavingCredentials(false);
    }
  };

  const handleTestCredentials = async () => {
    setIsTestingCredentials(true);
    try {
      const response = await fetch('/api/vision-warehouse/test-credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ credentials: credentialsJson || undefined })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Credentials test failed');
      }

      const result = await response.json();
      toast({
        title: "Credentials Valid",
        description: `Successfully connected to project: ${result.projectId}`
      });
    } catch (error: any) {
      toast({
        title: "Test Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsTestingCredentials(false);
    }
  };

  const handleSaveVisionWarehouseConfig = async () => {
    setIsSavingConfig(true);
    try {
      const response = await fetch('/api/widget-settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          googleVisionWarehouseCorpusId: corpusId.trim() || null,
          googleVisionWarehouseIndexId: indexId.trim() || null,
          googleVisionWarehouseEndpointId: endpointId.trim() || null,
          googleVisionWarehouseProjectNumber: projectNumber.trim() || null
        })
      });

      if (!response.ok) throw new Error('Failed to save configuration');

      queryClient.invalidateQueries({ queryKey: ['/api/widget-settings'] });

      toast({
        title: "Configuration Saved",
        description: "Vision Warehouse configuration has been updated."
      });
    } catch (error: any) {
      toast({
        title: "Failed to Save",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsSavingConfig(false);
    }
  };

  const saveVisualSearchSettingsMutation = useMutation({
    mutationFn: async (settings: Partial<WidgetSettings>) => {
      const response = await fetch('/api/widget-settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(settings)
      });
      if (!response.ok) throw new Error('Failed to save settings');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/widget-settings'] });
      toast({
        title: "Settings saved",
        description: "Visual search settings have been updated."
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save visual search settings.",
        variant: "destructive"
      });
    }
  });

  const handleSaveSettings = () => {
    saveVisualSearchSettingsMutation.mutate({
      clipSimilarityThreshold: clipThreshold.toString(),
      attributeSimilarityThreshold: attributeThreshold.toString(),
      perfectMatchThreshold: perfectMatchThreshold.toString(),
      verySimilarThreshold: verySimilarThreshold.toString(),
      somewhatSimilarThreshold: somewhatSimilarThreshold.toString(),
      backgroundRemovalEnabled: 'true',
      visualSearchModel,
      googleVisionWarehouseCorpusId: corpusId || undefined,
      googleVisionWarehouseIndexId: indexId || undefined,
      googleVisionWarehouseEndpointId: endpointId || undefined,
    });
  };

  const handleDeployIndex = async () => {
    if (!corpusId) {
      toast({
        title: "Missing Corpus ID",
        description: "Please enter a Corpus ID before deploying.",
        variant: "destructive"
      });
      return;
    }

    setIsDeploying(true);
    try {
      const response = await fetch('/api/vision-warehouse/deploy-index', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to deploy index');
      }

      const result = await response.json();
      
      if (result.indexId) setIndexId(result.indexId);
      if (result.endpointId) setEndpointId(result.endpointId);
      
      queryClient.invalidateQueries({ queryKey: ['/api/widget-settings'] });
      
      toast({
        title: "Index Deployed",
        description: result.isNewlyCreated 
          ? "Search index and endpoint have been created and deployed."
          : "Search index has been deployed successfully."
      });
    } catch (error: any) {
      toast({
        title: "Deployment Failed",
        description: error.message || "Failed to deploy search index.",
        variant: "destructive"
      });
    } finally {
      setIsDeploying(false);
    }
  };

  const handleUndeployIndex = async () => {
    setIsUndeploying(true);
    try {
      const response = await fetch('/api/vision-warehouse/undeploy-index', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to undeploy index');
      }
      
      toast({
        title: "Index Undeployed",
        description: "Search index has been undeployed. Serving costs have stopped."
      });
      
      setEndpointStatus({ state: 'UNDEPLOYED', isDeployed: false });
    } catch (error: any) {
      toast({
        title: "Undeploy Failed",
        description: error.message || "Failed to undeploy search index.",
        variant: "destructive"
      });
    } finally {
      setIsUndeploying(false);
    }
  };

  const checkEndpointStatus = async () => {
    try {
      const response = await fetch('/api/vision-warehouse/endpoint-status', {
        credentials: 'include',
      });
      if (response.ok) {
        const status = await response.json();
        setEndpointStatus(status);
      }
    } catch (error) {
      console.error('Failed to check endpoint status:', error);
    }
  };

  useEffect(() => {
    if (visualSearchModel === 'google_vision_warehouse' && endpointId && credentialsConfigured) {
      checkEndpointStatus();
    }
  }, [visualSearchModel, endpointId, credentialsConfigured]);

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => setLocation("/admin/settings")}
          className="gap-2 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Settings
        </Button>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <SlidersHorizontal className="w-6 h-6 text-purple-600" />
          Visual Search Settings
        </h1>
        <p className="text-muted-foreground mt-1">
          Configure matching thresholds and quality ranges for visual product search
        </p>
      </div>

      {settingsLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="space-y-6">
          <Card className="shadow-lg border-gray-200">
            <CardHeader className="border-b bg-gradient-to-r from-indigo-50 to-blue-50 py-4">
              <CardTitle className="text-base flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-600" />
                Visual Search Engine
              </CardTitle>
              <CardDescription className="mt-1">
                Powered by Google Vision Warehouse for accurate visual product search
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4 p-4 rounded-lg border-2 border-indigo-500 bg-indigo-50/50">
                <Check className="w-5 h-5 text-indigo-600 mt-0.5" />
                <div className="flex-1">
                  <div className="text-base font-medium flex items-center gap-2">
                    Google Vision Warehouse
                    <Badge className="text-xs bg-gradient-to-r from-blue-500 to-green-500">Active</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Google Cloud's managed visual search service. Excellent for jewelry with complex backgrounds, handles model/mannequin images well.
                  </p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">Google Managed</Badge>
                    <Badge variant="outline" className="text-xs">Best Accuracy</Badge>
                    <Badge variant="outline" className="text-xs">~₹0.005 per search</Badge>
                  </div>
                </div>
              </div>

              {true && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg border space-y-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <CloudCog className="w-4 h-4" />
                    Google Vision Warehouse Configuration
                  </div>
                  
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="projectNumber" className="text-sm">Project Number *</Label>
                      <Input
                        id="projectNumber"
                        value={projectNumber}
                        onChange={(e) => setProjectNumber(e.target.value)}
                        placeholder="e.g., 1059444719642"
                        className="mt-1"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Find this in Google Cloud Console → Project Settings (it's the numeric ID, not the project name)
                      </p>
                    </div>
                    
                    <div>
                      <Label htmlFor="corpusId" className="text-sm">Corpus ID</Label>
                      <Input
                        id="corpusId"
                        value={corpusId}
                        onChange={(e) => setCorpusId(e.target.value)}
                        placeholder="e.g., 5175842903476491062"
                        className="mt-1"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Find this in Google Cloud Console → Vertex AI Vision → Warehouses
                      </p>
                    </div>
                    
                    <div>
                      <Label htmlFor="indexId" className="text-sm">Index ID (Optional)</Label>
                      <Input
                        id="indexId"
                        value={indexId}
                        onChange={(e) => setIndexId(e.target.value)}
                        placeholder="Index ID for search"
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="endpointId" className="text-sm">Endpoint ID (Optional)</Label>
                      <Input
                        id="endpointId"
                        value={endpointId}
                        onChange={(e) => setEndpointId(e.target.value)}
                        placeholder="Deployed endpoint ID"
                        className="mt-1"
                      />
                    </div>

                    <Button
                      onClick={handleSaveVisionWarehouseConfig}
                      disabled={isSavingConfig}
                      variant="outline"
                      className="w-full"
                    >
                      {isSavingConfig ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Configuration"
                      )}
                    </Button>
                  </div>
                  
                  {/* Credentials Section */}
                  <div className="border-t pt-4 mt-2">
                    <Label className="text-sm font-medium">Service Account Credentials</Label>
                    
                    {credentialsConfigured ? (
                      <div className="mt-2">
                        <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg text-sm border border-green-200">
                          <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <div className="text-green-800 flex-1">
                            <strong>Credentials Configured</strong>
                            <p className="text-xs mt-1">Your Google service account is connected and working.</p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleTestCredentials}
                            disabled={isTestingCredentials}
                          >
                            {isTestingCredentials ? <Loader2 className="w-3 h-3 animate-spin" /> : "Test"}
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                          To update credentials, paste new JSON below and save.
                        </p>
                      </div>
                    ) : (
                      <div className="mt-2 flex items-start gap-2 p-3 bg-amber-50 rounded-lg text-sm border border-amber-200">
                        <Sparkles className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        <div className="text-amber-800">
                          <strong>Credentials Required</strong>
                          <p className="text-xs mt-1">Paste your Google Cloud service account JSON below to enable Vision Warehouse.</p>
                        </div>
                      </div>
                    )}
                    
                    <div className="mt-3">
                      <textarea
                        value={credentialsJson}
                        onChange={(e) => setCredentialsJson(e.target.value)}
                        placeholder='Paste your service account JSON here...\n{\n  "type": "service_account",\n  "project_id": "...",\n  ...\n}'
                        className="w-full h-32 p-3 text-xs font-mono border rounded-lg resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                    
                    <div className="flex gap-2 mt-2">
                      <Button
                        onClick={handleSaveCredentials}
                        disabled={!credentialsJson.trim() || isSavingCredentials}
                        className="flex-1"
                      >
                        {isSavingCredentials ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          "Save Credentials"
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={handleTestCredentials}
                        disabled={!credentialsJson.trim() || isTestingCredentials}
                      >
                        {isTestingCredentials ? <Loader2 className="w-4 h-4 animate-spin" /> : "Test"}
                      </Button>
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-3">
                    {endpointStatus && (
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm font-medium">Endpoint Status:</span>
                        <Badge variant={endpointStatus.isDeployed ? "default" : endpointStatus.state === 'CREATING' ? "secondary" : "outline"}>
                          {endpointStatus.state}
                        </Badge>
                      </div>
                    )}
                    
                    <div className="flex gap-2">
                      <Button
                        onClick={handleDeployIndex}
                        disabled={!corpusId || !credentialsConfigured || isDeploying}
                        className="flex-1 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700"
                      >
                        {isDeploying ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Deploying...
                          </>
                        ) : endpointId ? (
                          <>
                            <Check className="w-4 h-4 mr-2" />
                            Redeploy
                          </>
                        ) : (
                          <>
                            <CloudCog className="w-4 h-4 mr-2" />
                            Deploy Index
                          </>
                        )}
                      </Button>
                      
                      {endpointId && endpointStatus?.isDeployed && (
                        <Button
                          variant="outline"
                          onClick={handleUndeployIndex}
                          disabled={isUndeploying}
                          className="border-orange-300 text-orange-600 hover:bg-orange-50"
                        >
                          {isUndeploying ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            "Undeploy"
                          )}
                        </Button>
                      )}
                    </div>
                    
                    <p className="text-xs text-muted-foreground text-center">
                      {!credentialsConfigured 
                        ? "Save credentials first to enable deployment."
                        : endpointId 
                          ? "Your search index is deployed. Undeploy to stop serving costs." 
                          : "Creates and deploys a search index for visual product matching."}
                    </p>

                    <div className="pt-3 border-t p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-blue-900 text-sm">Automatic Processing</h4>
                          <p className="text-xs text-blue-700 mt-1">
                            When you sync products, the system automatically:
                          </p>
                          <ol className="text-xs text-blue-700 mt-2 space-y-1 list-decimal list-inside">
                            <li>Uploads product images to Vision Warehouse</li>
                            <li>Generates embeddings (analyzes images)</li>
                            <li>Updates the search index</li>
                          </ol>
                          <p className="text-xs text-blue-600 mt-2 italic">
                            No manual steps needed - just sync and wait!
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg border-gray-200">
            <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50 py-4">
              <CardTitle className="text-base flex items-center gap-2">
                <Eye className="w-4 h-4 text-purple-600" />
                Matching Thresholds
              </CardTitle>
              <CardDescription className="mt-1">
                Products must meet ALL thresholds to appear in search results
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label className="text-sm">Visual Similarity</Label>
                    <span className="text-sm font-semibold text-purple-600">{clipThreshold}%</span>
                  </div>
                  <Slider
                    value={[clipThreshold]}
                    onValueChange={(value) => setClipThreshold(value[0])}
                    min={0}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    How visually similar the images must look (default: 45%)
                  </p>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label className="text-sm">Attribute Match</Label>
                    <span className="text-sm font-semibold text-purple-600">{attributeThreshold}%</span>
                  </div>
                  <Slider
                    value={[attributeThreshold]}
                    onValueChange={(value) => setAttributeThreshold(value[0])}
                    min={0}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Match for jewelry attributes like metal, stones, style (default: 60%)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-gray-200">
            <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50 py-4">
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                Match Quality Labels
              </CardTitle>
              <CardDescription className="mt-1">
                Define similarity ranges for match quality badges
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label className="text-sm flex items-center gap-2">
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-100 text-green-700">Perfect Match</span>
                    </Label>
                    <span className="text-sm font-semibold text-green-600">{perfectMatchThreshold}%+</span>
                  </div>
                  <Slider
                    value={[perfectMatchThreshold]}
                    onValueChange={(value) => setPerfectMatchThreshold(value[0])}
                    min={80}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Minimum similarity for "Perfect Match" label (default: 96%)
                  </p>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label className="text-sm flex items-center gap-2">
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-purple-100 text-purple-700">Very Similar</span>
                    </Label>
                    <span className="text-sm font-semibold text-purple-600">{verySimilarThreshold}% - {perfectMatchThreshold - 1}%</span>
                  </div>
                  <Slider
                    value={[verySimilarThreshold]}
                    onValueChange={(value) => setVerySimilarThreshold(value[0])}
                    min={50}
                    max={perfectMatchThreshold - 1}
                    step={1}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Minimum similarity for "Very Similar" label (default: 85%)
                  </p>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label className="text-sm flex items-center gap-2">
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-700">Somewhat Similar</span>
                    </Label>
                    <span className="text-sm font-semibold text-blue-600">{somewhatSimilarThreshold}% - {verySimilarThreshold - 1}%</span>
                  </div>
                  <Slider
                    value={[somewhatSimilarThreshold]}
                    onValueChange={(value) => setSomewhatSimilarThreshold(value[0])}
                    min={30}
                    max={verySimilarThreshold - 1}
                    step={1}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Minimum similarity for "Somewhat Similar" label (default: 70%)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button
              onClick={handleSaveSettings}
              disabled={saveVisualSearchSettingsMutation.isPending}
              size="lg"
            >
              {saveVisualSearchSettingsMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Settings'
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
