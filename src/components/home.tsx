import CampaignCreator from "./CampaignCreator";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  BarChart,
  LineChart,
  PieChart,
  Activity,
  Users,
  Mail,
  Calendar,
  Settings,
  Plus,
  BellRing,
  Moon,
  Sun,
  Zap,
  Target,
  TrendingUp,
} from "lucide-react";
import LeadManagement from "./LeadManagement";
import SmartScheduler from "./SmartScheduler";
import AnalyticsOverview from "./AnalyticsOverview";
import SettingsOverview from "./SettingsOverview";
import EmailEditor from "./EmailEditor";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  // Mock data for campaigns
  const campaigns = [
    {
      id: 1,
      name: "Tech Startups Outreach",
      status: "active",
      sent: 245,
      opened: 132,
      replied: 48,
      progress: 65,
    },
    {
      id: 2,
      name: "SaaS Decision Makers",
      status: "scheduled",
      sent: 0,
      opened: 0,
      replied: 0,
      progress: 0,
    },
    {
      id: 3,
      name: "E-commerce Follow-up",
      status: "paused",
      sent: 178,
      opened: 89,
      replied: 21,
      progress: 45,
    },
  ];

  // Mock data for AI insights
  const aiInsights = [
    {
      id: 1,
      type: "optimization",
      message:
        "Adding personalized first names could increase your open rate by 22%",
      impact: "high",
    },
    {
      id: 2,
      type: "timing",
      message: "Sending emails on Tuesday mornings shows 15% better engagement",
      impact: "medium",
    },
    {
      id: 3,
      type: "content",
      message: "Your subject lines are too long. Keep them under 50 characters",
      impact: "high",
    },
  ];

  // Mock data for KPIs
  const kpis = [
    { label: "Open Rate", value: "42%", change: "+5%", trend: "up" },
    { label: "Reply Rate", value: "12%", change: "+2%", trend: "up" },
    { label: "Conversion", value: "3.8%", change: "-0.5%", trend: "down" },
    { label: "Leads Generated", value: "156", change: "+23", trend: "up" },
  ];

  return (
    <div className={`min-h-screen bg-background ${darkMode ? "dark" : ""}`}>
      <div className="flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b bg-background px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">PeanechMail</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <BellRing className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2">
                <Switch checked={darkMode} onCheckedChange={setDarkMode} id="dark-mode" />
                <Label htmlFor="dark-mode">
                  {darkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                </Label>
              </div>
              <Avatar>
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user123" alt="User" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>
        <main className="flex flex-1">
          {/* Sidebar */}
          <aside className="w-64 border-r bg-background p-4">
            <nav className="space-y-2">
              <Button variant="ghost" className={`w-full justify-start gap-2 ${activePage === "dashboard" ? "bg-muted" : ""}`} onClick={() => setActivePage("dashboard")}> <Activity className="h-4 w-4" /> Dashboard </Button>
              <Button variant="ghost" className={`w-full justify-start gap-2 ${activePage === "campaigns" ? "bg-muted" : ""}`} onClick={() => setActivePage("campaigns")}> <Mail className="h-4 w-4" /> Campaigns </Button>
              <Button variant="ghost" className={`w-full justify-start gap-2 ${activePage === "leads" ? "bg-muted" : ""}`} onClick={() => setActivePage("leads")}> <Users className="h-4 w-4" /> Leads </Button>
              <Button variant="ghost" className={`w-full justify-start gap-2 ${activePage === "smart-scheduler" ? "bg-muted" : ""}`} onClick={() => setActivePage("email-editor")}> <Calendar className="h-4 w-4" /> Email Editor </Button>
              <Button variant="ghost" className={`w-full justify-start gap-2 ${activePage === "schedule" ? "bg-muted" : ""}`} onClick={() => setActivePage("schedule")}> <Calendar className="h-4 w-4" /> Schedule </Button>              
              <Button variant="ghost" className={`w-full justify-start gap-2 ${activePage === "analytics" ? "bg-muted" : ""}`} onClick={() => setActivePage("analytics")}> <BarChart className="h-4 w-4" /> Analytics </Button>
              <Button variant="ghost" className={`w-full justify-start gap-2 ${activePage === "settings" ? "bg-muted" : ""}`} onClick={() => setActivePage("settings")}> <Settings className="h-4 w-4" /> Settings </Button>
            </nav>
            <Separator className="my-4" />
            <div className="rounded-lg bg-primary/10 p-4">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                <h3 className="font-medium">AI Assistant</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Your AI assistant is analyzing your campaigns. Check back for insights.
              </p>
              <Button size="sm" className="mt-3 w-full">View Insights</Button>
            </div>
          </aside>
          {/* Content Area */}
          <div className="flex-1 overflow-auto p-6">
            {activePage === "dashboard" && (
              <>
                {/* KPI Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {kpis.map((kpi, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-muted-foreground">
                            {kpi.label}
                          </p>
                          {kpi.trend === "up" ? (
                            <TrendingUp className="h-4 w-4 text-green-500" />
                          ) : (
                            <TrendingUp className="h-4 w-4 rotate-180 text-red-500" />
                          )}
                        </div>
                        <div className="mt-1 flex items-baseline">
                          <h3 className="text-2xl font-semibold">{kpi.value}</h3>
                          <span
                            className={`ml-2 text-xs ${kpi.trend === "up" ? "text-green-500" : "text-red-500"}`}
                          >
                            {kpi.change}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Campaign Performance */}
                  <Card className="col-span-1">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle>Campaign Performance</CardTitle>
                        <CardDescription>
                          Track your active campaigns
                        </CardDescription>
                      </div>
                      <Button size="sm">
                        <Plus className="mr-1 h-4 w-4" /> New Campaign
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {campaigns.map((campaign) => (
                          <div key={campaign.id} className="rounded-lg border p-4">
                            <div className="flex items-center justify-between">
                              <h3 className="font-medium">{campaign.name}</h3>
                              <Badge
                                variant={
                                  campaign.status === "active"
                                    ? "default"
                                    : campaign.status === "scheduled"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {campaign.status}
                              </Badge>
                            </div>
                            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                              <div>
                                <p className="text-muted-foreground">Sent</p>
                                <p className="font-medium">{campaign.sent}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Opened</p>
                                <p className="font-medium">{campaign.opened}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Replied</p>
                                <p className="font-medium">{campaign.replied}</p>
                              </div>
                            </div>
                            <div className="mt-4">
                              <div className="flex items-center justify-between text-xs">
                                <span>Progress</span>
                                <span>{campaign.progress}%</span>
                              </div>
                              <Progress
                                value={campaign.progress}
                                className="mt-1"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* AI Insights */}
                  <Card className="col-span-1">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5 text-primary" /> AI Insights
                      </CardTitle>
                      <CardDescription>
                        Smart recommendations to improve your campaigns
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {aiInsights.map((insight) => (
                          <div key={insight.id} className="rounded-lg border p-4">
                            <div className="flex items-center gap-2">
                              {insight.type === "optimization" && (
                                <Target className="h-4 w-4 text-blue-500" />
                              )}
                              {insight.type === "timing" && (
                                <Calendar className="h-4 w-4 text-purple-500" />
                              )}
                              {insight.type === "content" && (
                                <Mail className="h-4 w-4 text-amber-500" />
                              )}
                              <Badge variant="outline" className="capitalize">
                                {insight.type}
                              </Badge>
                              <Badge
                                variant={
                                  insight.impact === "high"
                                    ? "destructive"
                                    : "secondary"
                                }
                                className="ml-auto"
                              >
                                {insight.impact} impact
                              </Badge>
                            </div>
                            <p className="mt-2 text-sm">{insight.message}</p>
                            <div className="mt-3 flex justify-end gap-2">
                              <Button variant="outline" size="sm">
                                Dismiss
                              </Button>
                              <Button size="sm">Apply</Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
                {/* Analytics Section */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>Analytics Overview</CardTitle>
                    <CardDescription>
                      Campaign performance over time
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="overview">
                      <TabsList className="mb-4">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="opens">Opens</TabsTrigger>
                        <TabsTrigger value="replies">Replies</TabsTrigger>
                        <TabsTrigger value="conversions">Conversions</TabsTrigger>
                      </TabsList>
                      <TabsContent value="overview" className="space-y-4">
                        <div className="h-[300px] rounded-lg border bg-muted/20 p-4 flex items-center justify-center">
                          <div className="text-center">
                            <LineChart className="mx-auto h-10 w-10 text-muted-foreground" />
                            <p className="mt-2 text-sm text-muted-foreground">
                              Campaign performance chart would render here
                            </p>
                          </div>
                        </div>
                      </TabsContent>
                      <TabsContent value="opens" className="space-y-4">
                        <div className="h-[300px] rounded-lg border bg-muted/20 p-4 flex items-center justify-center">
                          <div className="text-center">
                            <BarChart className="mx-auto h-10 w-10 text-muted-foreground" />
                            <p className="mt-2 text-sm text-muted-foreground">
                              Email opens chart would render here
                            </p>
                          </div>
                        </div>
                      </TabsContent>
                      <TabsContent value="replies" className="space-y-4">
                        <div className="h-[300px] rounded-lg border bg-muted/20 p-4 flex items-center justify-center">
                          <div className="text-center">
                            <BarChart className="mx-auto h-10 w-10 text-muted-foreground" />
                            <p className="mt-2 text-sm text-muted-foreground">
                              Email replies chart would render here
                            </p>
                          </div>
                        </div>
                      </TabsContent>
                      <TabsContent value="conversions" className="space-y-4">
                        <div className="h-[300px] rounded-lg border bg-muted/20 p-4 flex items-center justify-center">
                          <div className="text-center">
                            <PieChart className="mx-auto h-10 w-10 text-muted-foreground" />
                            <p className="mt-2 text-sm text-muted-foreground">
                              Conversion metrics would render here
                            </p>
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
                {/* ...add more dashboard content as needed... */}
              </>
            )}
            {activePage === "campaigns" && <CampaignCreator />}
            {/* Add more content for leads, schedule, analytics, settings as needed */}
            {activePage === "leads" && <LeadManagement />}
            {activePage === "email-editor" && <EmailEditor />}
            {activePage === "schedule" && <SmartScheduler />}
            {activePage === "analytics" && <AnalyticsOverview />}
            {activePage === "settings" && <SettingsOverview />}
          </div>
        </main>
      </div>
    </div>
  )
};