import React, { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Clock,
  Calendar as CalendarIcon,
  Globe,
  Zap,
  Info,
} from "lucide-react";

interface SmartSchedulerProps {
  onScheduleSet?: (schedule: ScheduleData) => void;
  recipients?: Recipient[];
  defaultTimezone?: string;
}

interface Recipient {
  id: string;
  name: string;
  email: string;
  timezone?: string;
  bestTime?: string;
}

interface ScheduleData {
  date: Date;
  time: string;
  timezone: string;
  useOptimalTiming: boolean;
}

const SmartScheduler: React.FC<SmartSchedulerProps> = ({
  onScheduleSet = () => {},
  recipients = [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      timezone: "America/New_York",
      bestTime: "10:00 AM",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      timezone: "Europe/London",
      bestTime: "2:00 PM",
    },
    {
      id: "3",
      name: "Akira Tanaka",
      email: "akira@example.com",
      timezone: "Asia/Tokyo",
      bestTime: "9:00 AM",
    },
    {
      id: "4",
      name: "Maria Garcia",
      email: "maria@example.com",
      timezone: "Europe/Madrid",
      bestTime: "11:00 AM",
    },
  ],
  defaultTimezone = "America/New_York",
}) => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState("09:00");
  const [timezone, setTimezone] = useState(defaultTimezone);
  const [useOptimalTiming, setUseOptimalTiming] = useState(true);
  const [activeTab, setActiveTab] = useState("calendar");

  // Simulated optimal times data
  const optimalTimes = [
    { hour: 9, score: 65 },
    { hour: 10, score: 85 },
    { hour: 11, score: 90 },
    { hour: 12, score: 70 },
    { hour: 13, score: 60 },
    { hour: 14, score: 75 },
    { hour: 15, score: 80 },
    { hour: 16, score: 65 },
    { hour: 17, score: 50 },
  ];

  const timezones = [
    "America/New_York",
    "America/Los_Angeles",
    "America/Chicago",
    "Europe/London",
    "Europe/Paris",
    "Asia/Tokyo",
    "Asia/Singapore",
    "Australia/Sydney",
    "Pacific/Auckland",
  ];

  const handleScheduleConfirm = () => {
    if (!date) return;

    onScheduleSet({
      date,
      time,
      timezone,
      useOptimalTiming,
    });
  };

  const formatTime = (hour: number) => {
    return `${hour}:00`;
  };

  const getTimeScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-gray-300";
  };

  const getRecommendedTime = () => {
    const bestTime = optimalTimes.reduce((prev, current) =>
      prev.score > current.score ? prev : current,
    );
    return formatTime(bestTime.hour);
  };

  return (
    <Card className="w-full max-w-4xl bg-background border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold">
              Smart Scheduler
            </CardTitle>
            <CardDescription className="mt-1">
              Optimize your email delivery timing for maximum engagement
            </CardDescription>
          </div>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Zap size={14} />
            AI Powered
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 mb-6">
            <TabsTrigger value="calendar" className="flex items-center gap-2">
              <CalendarIcon size={16} />
              Calendar View
            </TabsTrigger>
            <TabsTrigger value="heatmap" className="flex items-center gap-2">
              <Clock size={16} />
              Optimal Timing
            </TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium mb-2">Select Date</h3>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="border rounded-md"
                />
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium mb-2">Select Time</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {[9, 10, 11, 12, 13, 14, 15, 16, 17].map((hour) => (
                      <Button
                        key={hour}
                        variant={time === `${hour}:00` ? "default" : "outline"}
                        onClick={() => setTime(`${hour}:00`)}
                        className="relative"
                      >
                        {hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 AM`}
                        {optimalTimes.find((t) => t.hour === hour)?.score >=
                          80 && (
                          <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full" />
                        )}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium">Timezone</h3>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Globe size={14} className="mr-1" />
                      Recipient timezones analyzed
                    </div>
                  </div>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      {timezones.map((tz) => (
                        <SelectItem key={tz} value={tz}>
                          {tz.replace("_", " ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4">
                  <TooltipProvider>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium flex items-center">
                        Use AI Optimal Timing
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info
                              size={14}
                              className="ml-1 text-muted-foreground cursor-help"
                            />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="w-[200px] text-xs">
                              AI will adjust delivery times based on recipient
                              behavior and timezone for maximum engagement.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setUseOptimalTiming(!useOptimalTiming)}
                        className={
                          useOptimalTiming
                            ? "bg-primary text-primary-foreground"
                            : ""
                        }
                      >
                        {useOptimalTiming ? "Enabled" : "Disabled"}
                      </Button>
                    </div>
                  </TooltipProvider>

                  {useOptimalTiming && (
                    <div className="bg-muted/50 p-3 rounded-md text-sm">
                      <p className="text-muted-foreground mb-2">
                        AI will optimize delivery for each recipient based on
                        their timezone and past engagement patterns.
                      </p>
                      <p className="font-medium">
                        Recommended time:{" "}
                        <span className="text-primary">
                          {getRecommendedTime()}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={handleScheduleConfirm}>Set Schedule</Button>
            </div>
          </TabsContent>

          <TabsContent value="heatmap" className="space-y-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium mb-4">
                  Engagement Heatmap by Hour
                </h3>
                <div className="space-y-4">
                  {optimalTimes.map((timeSlot) => (
                    <div
                      key={timeSlot.hour}
                      className="flex items-center space-x-4"
                    >
                      <div className="w-16 text-sm">
                        {timeSlot.hour > 12
                          ? `${timeSlot.hour - 12}:00 PM`
                          : `${timeSlot.hour}:00 AM`}
                      </div>
                      <div className="flex-1 h-8 bg-muted rounded-md overflow-hidden">
                        <div
                          className={`h-full ${getTimeScoreColor(timeSlot.score)}`}
                          style={{ width: `${timeSlot.score}%` }}
                        />
                      </div>
                      <div className="w-10 text-sm font-medium">
                        {timeSlot.score}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">
                  Recipient Timezone Distribution
                </h3>
                <div className="border rounded-md p-4 bg-muted/30">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {recipients.map((recipient) => (
                      <div
                        key={recipient.id}
                        className="flex items-center justify-between p-2 bg-background rounded border"
                      >
                        <div className="truncate">
                          <p className="font-medium truncate">
                            {recipient.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {recipient.email}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs">
                            {recipient.timezone?.replace("_", " ")}
                          </p>
                          <p className="text-xs font-medium text-primary">
                            {recipient.bestTime}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  onClick={() => setActiveTab("calendar")}
                  className="w-full"
                >
                  Apply Optimal Times
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default SmartScheduler;
