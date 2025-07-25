import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Clock,
  Mail,
  Send,
  Settings,
  Users,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import { useState as useEmailEditorState } from "react";

// Mock EmailEditor component since the actual one is not available
const EmailEditor = ({ initialContent = "", onChange = (_: any) => {} }) => {
  const [content, setContent] = useState(initialContent);

  const handleChange = (e) => {
    const newContent = e.target.value;
    setContent(newContent);
    onChange(newContent);
  };

  return (
    <div className="border border-border rounded-md p-4 bg-background">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            Bold
          </Button>
          <Button variant="outline" size="sm">
            Italic
          </Button>
          <Button variant="outline" size="sm">
            Link
          </Button>
        </div>
        <Button variant="outline" size="sm">
          Preview
        </Button>
      </div>
      <Textarea
        value={content}
        onChange={handleChange}
        placeholder="Write your email content here..."
        className="min-h-[300px]"
      />
      <div className="mt-4 p-3 bg-muted/30 rounded-md border border-border">
        <h4 className="text-sm font-medium mb-2 flex items-center">
          <span className="bg-blue-500/10 text-blue-500 p-1 rounded mr-2">
            <Mail className="h-4 w-4" />
          </span>
          AI Writing Suggestions
        </h4>
        <ul className="text-sm text-muted-foreground space-y-2">
          <li className="flex items-start">
            <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
            Try adding a personalized greeting to increase engagement
          </li>
          <li className="flex items-start">
            <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
            Your email is concise which improves readability
          </li>
        </ul>
      </div>
    </div>
  );
};

// Mock SmartScheduler component

interface Schedule {
  startDate: Date;
  sendTime: string;
  timezone: string;
  useAiOptimization: boolean;
}

const SmartScheduler = ({
  initialSchedule = {
    startDate: new Date(),
    sendTime: "09:00",
    timezone: "UTC",
    useAiOptimization: true,
  },
  onChange = (_: any) => {},
  recipients = [],
}: {
  initialSchedule?: Schedule;
  onChange?: (schedule: Schedule) => void;
  recipients?: any[];
}) => {
  const [schedule, setSchedule] = useState<Schedule>(initialSchedule);

  const handleChange = (field, value) => {
    const updatedSchedule = {
      ...schedule,
      [field]: value,
    };
    setSchedule(updatedSchedule);
    onChange(updatedSchedule);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="start-date">Start Date</Label>
          <Input
            id="start-date"
            type="date"
            value={
              schedule.startDate instanceof Date
                ? schedule.startDate.toISOString().split("T")[0]
                : ""
            }
            onChange={(e) =>
              handleChange("startDate", new Date(e.target.value))
            }
          />
        </div>
        <div>
          <Label htmlFor="send-time">Send Time</Label>
          <Input
            id="send-time"
            type="time"
            value={schedule.sendTime}
            onChange={(e) => handleChange("sendTime", e.target.value)}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="timezone">Timezone</Label>
        <select
          id="timezone"
          aria-label="Timezone"
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          value={schedule.timezone}
          onChange={(e) => handleChange("timezone", e.target.value)}
        >
          <option value="UTC">UTC</option>
          <option value="EST">EST</option>
          <option value="PST">PST</option>
          <option value="GMT">GMT</option>
        </select>
      </div>

      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="ai-optimization"
          checked={schedule.useAiOptimization}
          onChange={(e) => handleChange("useAiOptimization", e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
          title="Use AI to optimize sending times"
        />
        <Label htmlFor="ai-optimization" className="text-sm font-medium">
          Use AI to optimize sending times based on recipient behavior
        </Label>
      </div>

      <div className="mt-4 p-4 bg-muted/30 rounded-lg border border-border">
        <h3 className="text-sm font-medium mb-3">
          AI Recommended Sending Times
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {recipients.length > 0 ? (
            <>
              <div className="p-2 bg-primary/10 rounded border border-primary/20 text-center">
                <p className="text-xs text-muted-foreground">Best Overall</p>
                <p className="font-medium">Tuesday, 10:30 AM</p>
              </div>
              <div className="p-2 bg-muted/50 rounded border border-border text-center">
                <p className="text-xs text-muted-foreground">
                  Highest Open Rate
                </p>
                <p className="font-medium">Wednesday, 8:15 AM</p>
              </div>
              <div className="p-2 bg-muted/50 rounded border border-border text-center">
                <p className="text-xs text-muted-foreground">
                  Highest Reply Rate
                </p>
                <p className="font-medium">Thursday, 2:45 PM</p>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground col-span-3">
              Select recipients to see AI recommendations
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

interface CampaignCreatorProps {
  onSave?: (campaign: any) => void;
  onCancel?: () => void;
  initialData?: any;
}

const CampaignCreator = ({
  onSave = () => {},
  onCancel = () => {},
  initialData = {},
}: CampaignCreatorProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [campaignData, setCampaignData] = useState({
    name: initialData.name || "",
    subject: initialData.subject || "",
    emailContent: initialData.emailContent || "",
    recipients: initialData.recipients || [],
    schedule: initialData.schedule || {
      startDate: new Date(),
      sendTime: "09:00",
      timezone: "UTC",
      useAiOptimization: true,
    },
  });

  const steps = [
    {
      id: 1,
      name: "Campaign Settings",
      icon: <Settings className="h-5 w-5" />,
    },
    { id: 2, name: "Compose Email", icon: <Mail className="h-5 w-5" /> },
    { id: 3, name: "Select Recipients", icon: <Users className="h-5 w-5" /> },
    { id: 4, name: "Schedule", icon: <Clock className="h-5 w-5" /> },
    { id: 5, name: "Review & Launch", icon: <Send className="h-5 w-5" /> },
  ];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSave();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      onCancel();
    }
  };

  const handleSave = () => {
    onSave(campaignData);
  };

  const updateCampaignData = (field: string, value: any) => {
    setCampaignData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEmailContentChange = (content: string) => {
    updateCampaignData("emailContent", content);
  };

  const handleScheduleChange = (scheduleData: any) => {
    updateCampaignData("schedule", scheduleData);
  };

  // Mock recipients data
  const mockRecipients = [
    { id: 1, name: "John Doe", email: "john@example.com", score: 85 },
    { id: 2, name: "Jane Smith", email: "jane@example.com", score: 92 },
    { id: 3, name: "Robert Johnson", email: "robert@example.com", score: 78 },
    { id: 4, name: "Emily Davis", email: "emily@example.com", score: 89 },
    { id: 5, name: "Michael Wilson", email: "michael@example.com", score: 76 },
  ];

  const [selectedRecipients, setSelectedRecipients] = useState<number[]>(
    initialData.recipients?.map((r: any) => r.id) || [],
  );

  const toggleRecipient = (id: number) => {
    setSelectedRecipients((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id],
    );

    const updatedRecipients = mockRecipients.filter(
      (r) => selectedRecipients.includes(r.id) || r.id === id,
    );

    updateCampaignData("recipients", updatedRecipients);
  };

  return (
    <div className="bg-background w-full max-w-5xl mx-auto rounded-xl shadow-lg border border-border">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {initialData.name ? "Edit Campaign" : "Create New Campaign"}
          </h1>
          <Progress
            value={(currentStep / steps.length) * 100}
            className="h-2"
          />

          <div className="flex justify-between mt-4 overflow-x-auto pb-2">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex items-center ${currentStep >= step.id ? "text-primary" : "text-muted-foreground"} mr-4 last:mr-0`}
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full mr-2 ${currentStep >= step.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                >
                  {currentStep > step.id ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    step.icon
                  )}
                </div>
                <span className="text-sm font-medium hidden sm:inline">
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Card className="border-border">
          <CardContent className="p-6">
            {currentStep === 1 && (
              <div className="space-y-4">
                <CardTitle className="text-xl mb-4">
                  Campaign Settings
                </CardTitle>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="campaign-name">Campaign Name</Label>
                    <Input
                      id="campaign-name"
                      placeholder="Enter campaign name"
                      value={campaignData.name}
                      onChange={(e) =>
                        updateCampaignData("name", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="campaign-subject">Email Subject</Label>
                    <Input
                      id="campaign-subject"
                      placeholder="Enter email subject"
                      value={campaignData.subject}
                      onChange={(e) =>
                        updateCampaignData("subject", e.target.value)
                      }
                    />
                  </div>
                  <div className="bg-muted/30 p-4 rounded-lg border border-border">
                    <h3 className="text-sm font-medium mb-2 flex items-center">
                      <span className="bg-blue-500/10 text-blue-500 p-1 rounded mr-2">
                        <Settings className="h-4 w-4" />
                      </span>
                      AI Optimization Tips
                    </h3>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li className="flex items-start">
                        <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                        Use personalized subject lines to increase open rates by
                        up to 26%
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                        Keep subject lines between 3-5 words for optimal
                        performance
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <CardTitle className="text-xl mb-4">Compose Email</CardTitle>
                <EmailEditor
                  initialContent={campaignData.emailContent}
                  onChange={handleEmailContentChange}
                />
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <CardTitle className="text-xl mb-4">
                  Select Recipients
                </CardTitle>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-muted-foreground">
                      {selectedRecipients.length} recipients selected
                    </p>
                    <Button variant="outline" size="sm">
                      Import Recipients
                    </Button>
                  </div>

                  <div className="border border-border rounded-lg overflow-hidden">
                    <div className="grid grid-cols-12 bg-muted/50 p-3 text-sm font-medium text-muted-foreground">
                      <div className="col-span-1"></div>
                      <div className="col-span-3">Name</div>
                      <div className="col-span-5">Email</div>
                      <div className="col-span-3">AI Score</div>
                    </div>

                    {mockRecipients.map((recipient) => (
                      <div
                        key={recipient.id}
                        className={`grid grid-cols-12 p-3 text-sm border-t border-border hover:bg-muted/20 cursor-pointer ${selectedRecipients.includes(recipient.id) ? "bg-primary/5" : ""}`}
                        onClick={() => toggleRecipient(recipient.id)}
                      >
                        <div className="col-span-1 flex items-center">
                          <div
                            className={`w-4 h-4 rounded border ${selectedRecipients.includes(recipient.id) ? "bg-primary border-primary" : "border-muted-foreground"} flex items-center justify-center`}
                          >
                            {selectedRecipients.includes(recipient.id) && (
                              <Check className="h-3 w-3 text-primary-foreground" />
                            )}
                          </div>
                        </div>
                        <div className="col-span-3 flex items-center">
                          {recipient.name}
                        </div>
                        <div className="col-span-5 flex items-center text-muted-foreground">
                          {recipient.email}
                        </div>
                        <div className="col-span-3 flex items-center">
                          <div className="flex items-center">
                            <div
                              className={`w-8 h-2 rounded-full ${recipient.score > 85 ? "bg-green-500" : recipient.score > 75 ? "bg-yellow-500" : "bg-red-500"} mr-2`}
                            ></div>
                            <span
                              className={`${recipient.score > 85 ? "text-green-500" : recipient.score > 75 ? "text-yellow-500" : "text-red-500"}`}
                            >
                              {recipient.score}%
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <CardTitle className="text-xl mb-4">
                  Schedule Campaign
                </CardTitle>
                <SmartScheduler
                  initialSchedule={campaignData.schedule}
                  onChange={handleScheduleChange}
                  recipients={campaignData.recipients}
                />
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6">
                <CardTitle className="text-xl mb-4">Review & Launch</CardTitle>

                <div className="space-y-6">
                  <div className="bg-muted/30 p-4 rounded-lg border border-border">
                    <h3 className="font-medium mb-2">Campaign Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Campaign Name</p>
                        <p className="font-medium">{campaignData.name}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Email Subject</p>
                        <p className="font-medium">{campaignData.subject}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg border border-border">
                    <h3 className="font-medium mb-2">Recipients</h3>
                    <p className="text-sm">
                      <span className="font-medium">
                        {selectedRecipients.length}
                      </span>
                      <span className="text-muted-foreground">
                        {" "}
                        recipients selected
                      </span>
                    </p>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg border border-border">
                    <h3 className="font-medium mb-2">Schedule</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Start Date</p>
                        <p className="font-medium">
                          {campaignData.schedule.startDate.toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Send Time</p>
                        <p className="font-medium">
                          {campaignData.schedule.sendTime} (
                          {campaignData.schedule.timezone})
                        </p>
                      </div>
                      <div className="col-span-1 md:col-span-2">
                        <p className="text-muted-foreground">AI Optimization</p>
                        <p className="font-medium">
                          {campaignData.schedule.useAiOptimization
                            ? "Enabled"
                            : "Disabled"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg border border-border">
                    <h3 className="font-medium mb-2">AI Campaign Score</h3>
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center text-white font-bold mr-3">
                        92
                      </div>
                      <div>
                        <p className="font-medium">Excellent</p>
                        <p className="text-sm text-muted-foreground">
                          Your campaign is optimized for high performance
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex justify-between border-t border-border p-6">
            <Button variant="outline" onClick={handleBack}>
              {currentStep === 1 ? "Cancel" : "Back"}
            </Button>
            <Button
              onClick={handleNext}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
            >
              {currentStep === steps.length ? "Launch Campaign" : "Continue"}
              {currentStep !== steps.length && (
                <ChevronRight className="ml-2 h-4 w-4" />
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default CampaignCreator;
