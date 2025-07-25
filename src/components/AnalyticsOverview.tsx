
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
    CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
    LineChart,
    BarChart,
    PieChart,
    TrendingUp,
    TrendingDown,
    Users,
    Mail,
    MousePointer,
    Target,
    Calendar,
    Filter,
    Download,
} from "lucide-react";
import { useState } from "react";

const AnalyticsOverview = () => {
    const [activeTab, setActiveTab] = useState("overview");

    // Mock analytics data
    const analyticsData = {
        totalSent: 12450,
        totalOpened: 7890,
        totalClicked: 2340,
        totalReplied: 890,
        totalUnsubscribed: 45,
        totalBounced: 123,
        openRate: 63.4,
        clickRate: 18.8,
        replyRate: 7.1,
        unsubscribeRate: 0.4,
        bounceRate: 1.0,
    };

    const performanceMetrics = [
        {
            label: "Open Rate",
            value: `${analyticsData.openRate}%`,
            change: "+2.3%",
            trend: "up",
            icon: <Mail className="h-4 w-4" />
        },
        {
            label: "Click Rate",
            value: `${analyticsData.clickRate}%`,
            change: "+0.8%",
            trend: "up",
            icon: <MousePointer className="h-4 w-4" />
        },
        {
            label: "Reply Rate",
            value: `${analyticsData.replyRate}%`,
            change: "-0.2%",
            trend: "down",
            icon: <Target className="h-4 w-4" />
        },
        {
            label: "Unsubscribe Rate",
            value: `${analyticsData.unsubscribeRate}%`,
            change: "+0.1%",
            trend: "down",
            icon: <Users className="h-4 w-4" />
        },
    ];

    const handleTabChange = (value: string) => {
        setActiveTab(value);
    };

    return (
        <div className="space-y-6">
            {/* Performance Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {performanceMetrics.map((metric, index) => (
                    <Card key={index}>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    {metric.icon}
                                    <p className="text-sm font-medium text-muted-foreground">
                                        {metric.label}
                                    </p>
                                </div>
                                {metric.trend === "up" ? (
                                    <TrendingUp className="h-4 w-4 text-green-500" />
                                ) : (
                                    <TrendingDown className="h-4 w-4 text-red-500" />
                                )}
                            </div>
                            <div className="mt-2 flex items-baseline space-x-2">
                                <h3 className="text-2xl font-bold">{metric.value}</h3>
                                <span className={`text-xs ${metric.trend === "up" ? "text-green-500" : "text-red-500"
                                    }`}>
                                    {metric.change}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Analytics Chart Section */}
            <Card className="mt-6">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Analytics Overview</CardTitle>
                        <CardDescription>
                            Campaign performance over time
                        </CardDescription>
                    </div>
                    <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                            <Filter className="mr-2 h-4 w-4" />
                            Filter
                        </Button>
                        <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Tabs value={activeTab} onValueChange={handleTabChange}>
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
                                    <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                                        <div>
                                            <p className="font-semibold text-blue-600">{analyticsData.totalSent.toLocaleString()}</p>
                                            <p className="text-muted-foreground">Total Sent</p>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-green-600">{analyticsData.totalOpened.toLocaleString()}</p>
                                            <p className="text-muted-foreground">Total Opened</p>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-purple-600">{analyticsData.totalClicked.toLocaleString()}</p>
                                            <p className="text-muted-foreground">Total Clicked</p>
                                        </div>
                                    </div>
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
                                    <div className="mt-4">
                                        <div className="flex items-center justify-center space-x-4">
                                            <Badge variant="secondary">Open Rate: {analyticsData.openRate}%</Badge>
                                            <Progress value={analyticsData.openRate} className="w-24" />
                                        </div>
                                    </div>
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
                                    <div className="mt-4">
                                        <div className="flex items-center justify-center space-x-4">
                                            <Badge variant="secondary">Reply Rate: {analyticsData.replyRate}%</Badge>
                                            <Progress value={analyticsData.replyRate} className="w-24" />
                                        </div>
                                    </div>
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
                                    <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="font-semibold text-orange-600">{analyticsData.totalReplied}</p>
                                            <p className="text-muted-foreground">Replies</p>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-red-600">{analyticsData.totalUnsubscribed}</p>
                                            <p className="text-muted-foreground">Unsubscribed</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Last updated: {new Date().toLocaleDateString()}</span>
                    </div>
                    <Button variant="ghost" size="sm">
                        View Detailed Report
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
};

export default AnalyticsOverview;