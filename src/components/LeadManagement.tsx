import React, { useState } from "react";
import {
  Search,
  Filter,
  ChevronDown,
  Star,
  StarHalf,
  StarOff,
  UserPlus,
  Tag,
  MoreHorizontal,
  ArrowUpDown,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  position: string;
  score: number;
  tags: string[];
  lastContact?: string;
  category: "high" | "medium" | "low";
  avatar?: string;
}

const LeadManagement = () => {
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("all");

  // Mock data for leads
  const mockLeads: Lead[] = [
    {
      id: "1",
      name: "Alex Johnson",
      email: "alex@techcompany.com",
      company: "Tech Innovations Inc.",
      position: "CTO",
      score: 92,
      tags: ["tech", "decision-maker"],
      lastContact: "2023-05-15",
      category: "high",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    },
    {
      id: "2",
      name: "Sarah Williams",
      email: "sarah@growthfirm.co",
      company: "Growth Strategies",
      position: "Marketing Director",
      score: 85,
      tags: ["marketing", "saas"],
      lastContact: "2023-05-10",
      category: "high",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    },
    {
      id: "3",
      name: "Michael Chen",
      email: "michael@startupvision.io",
      company: "Startup Vision",
      position: "CEO",
      score: 78,
      tags: ["startup", "investor"],
      lastContact: "2023-05-05",
      category: "medium",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    },
    {
      id: "4",
      name: "Emily Rodriguez",
      email: "emily@digitalmarketing.com",
      company: "Digital Marketing Solutions",
      position: "Head of Sales",
      score: 65,
      tags: ["sales", "marketing"],
      category: "medium",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    },
    {
      id: "5",
      name: "David Kim",
      email: "david@innovatetech.com",
      company: "Innovate Technologies",
      position: "Product Manager",
      score: 45,
      tags: ["product", "tech"],
      category: "low",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    },
  ];

  const filteredLeads =
    activeTab === "all"
      ? mockLeads
      : mockLeads.filter((lead) => lead.category === activeTab);

  const toggleLeadSelection = (id: string) => {
    setSelectedLeads((prev) =>
      prev.includes(id)
        ? prev.filter((leadId) => leadId !== id)
        : [...prev, id],
    );
  };

  const renderScoreStars = (score: number) => {
    if (score >= 80)
      return <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />;
    if (score >= 60)
      return <StarHalf className="h-5 w-5 text-yellow-500 fill-yellow-500" />;
    return <StarOff className="h-5 w-5 text-gray-400" />;
  };

  return (
    <div className="bg-background min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Lead Management</h1>
            <p className="text-muted-foreground mt-1">
              Manage and organize your AI-scored prospects
            </p>
          </div>
          <Button>
            <UserPlus className="mr-2 h-4 w-4" />
            Add New Lead
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar with filters */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
                <CardDescription>Refine your lead list</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2">Lead Score</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="high-score" />
                      <label htmlFor="high-score" className="text-sm">
                        High (80-100)
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="medium-score" />
                      <label htmlFor="medium-score" className="text-sm">
                        Medium (60-79)
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="low-score" />
                      <label htmlFor="low-score" className="text-sm">
                        Low (0-59)
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Tags</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="tag-tech" />
                      <label htmlFor="tag-tech" className="text-sm">
                        Tech
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="tag-marketing" />
                      <label htmlFor="tag-marketing" className="text-sm">
                        Marketing
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="tag-sales" />
                      <label htmlFor="tag-sales" className="text-sm">
                        Sales
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="tag-startup" />
                      <label htmlFor="tag-startup" className="text-sm">
                        Startup
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Last Contact</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="last-7-days" />
                      <label htmlFor="last-7-days" className="text-sm">
                        Last 7 days
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="last-30-days" />
                      <label htmlFor="last-30-days" className="text-sm">
                        Last 30 days
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="never-contacted" />
                      <label htmlFor="never-contacted" className="text-sm">
                        Never contacted
                      </label>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Apply Filters
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search leads..." className="pl-9" />
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex-1 sm:flex-none">
                      <Filter className="mr-2 h-4 w-4" />
                      Sort
                      <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>
                      <ArrowUpDown className="mr-2 h-4 w-4" />
                      Score (High to Low)
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <ArrowUpDown className="mr-2 h-4 w-4" />
                      Score (Low to High)
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <ArrowUpDown className="mr-2 h-4 w-4" />
                      Name (A-Z)
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <ArrowUpDown className="mr-2 h-4 w-4" />
                      Last Contact
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" className="flex-1 sm:flex-none">
                  <Tag className="mr-2 h-4 w-4" />
                  Add to Campaign
                </Button>
              </div>
            </div>

            <Tabs
              defaultValue="all"
              className="mb-6"
              onValueChange={setActiveTab}
            >
              <TabsList className="grid grid-cols-3 w-full sm:w-[400px]">
                <TabsTrigger value="all">All Leads</TabsTrigger>
                <TabsTrigger value="high">High Potential</TabsTrigger>
                <TabsTrigger value="medium">Medium Potential</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="space-y-4">
              {filteredLeads.map((lead) => (
                <Card key={lead.id} className="overflow-hidden">
                  <div className="flex">
                    {/* Score indicator */}
                    <div
                      className={`w-2 h-full ${lead.category === "high" ? "bg-green-500" : lead.category === "medium" ? "bg-yellow-500" : "bg-gray-300"}`}
                    />
                    <div className="flex-1 p-4">
                      <div className="flex flex-col sm:flex-row justify-between">
                        <div className="flex items-center gap-4 mb-4 sm:mb-0">
                          <Checkbox
                            checked={selectedLeads.includes(lead.id)}
                            onCheckedChange={() => toggleLeadSelection(lead.id)}
                          />
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={lead.avatar} alt={lead.name} />
                            <AvatarFallback>
                              {lead.name.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{lead.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {lead.email}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md">
                                  {renderScoreStars(lead.score)}
                                  <span className="font-medium">
                                    {lead.score}
                                  </span>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>AI Confidence Score</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>View Details</DropdownMenuItem>
                              <DropdownMenuItem>Edit Lead</DropdownMenuItem>
                              <DropdownMenuItem>
                                Add to Campaign
                              </DropdownMenuItem>
                              <DropdownMenuItem>Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <div className="text-sm text-muted-foreground">
                            Company
                          </div>
                          <div>{lead.company}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">
                            Position
                          </div>
                          <div>{lead.position}</div>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {lead.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      {lead.lastContact && (
                        <div className="mt-4 text-sm text-muted-foreground">
                          Last contacted:{" "}
                          {new Date(lead.lastContact).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {filteredLeads.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No leads found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadManagement;
