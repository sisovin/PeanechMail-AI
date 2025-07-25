import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  Mail,
  Paperclip,
  Send,
  Smile,
  Type,
  Underline,
  Wand2,
} from "lucide-react";

interface EmailEditorProps {
  initialSubject?: string;
  initialContent?: string;
  onSave?: (subject: string, content: string) => void;
  onSend?: (subject: string, content: string) => void;
  recipientEmail?: string;
  recipientName?: string;
}

const EmailEditor = ({
  initialSubject = "",
  initialContent = "",
  onSave = () => {},
  onSend = () => {},
  recipientEmail = "prospect@company.com",
  recipientName = "John Smith",
}: EmailEditorProps) => {
  const [subject, setSubject] = useState(initialSubject);
  const [content, setContent] = useState(initialContent);
  const [activeTab, setActiveTab] = useState("compose");
  const [suggestions, setSuggestions] = useState<
    Array<{ id: string; text: string; type: string }>
  >([]);

  // Mock AI suggestions based on content
  const generateSuggestions = (text: string) => {
    // This would be replaced with actual AI API calls
    const mockSuggestions = [
      {
        id: "1",
        text: "Consider adding a personalized greeting",
        type: "improvement",
      },
      {
        id: "2",
        text: "Your email might be too long. Consider shortening it for better engagement.",
        type: "warning",
      },
      {
        id: "3",
        text: "Add a clear call-to-action at the end",
        type: "improvement",
      },
      {
        id: "4",
        text: "This opening has a 65% higher open rate than average",
        type: "positive",
      },
    ];

    setSuggestions(mockSuggestions);
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);

    // Generate suggestions when content changes
    if (newContent.length > 20) {
      generateSuggestions(newContent);
    }
  };

  const handleSend = () => {
    onSend(subject, content);
  };

  const handleSave = () => {
    onSave(subject, content);
  };

  const applySuggestion = (suggestion: string) => {
    // This is a simplified implementation
    // In a real app, you would apply the suggestion more intelligently
    setContent(content + "\n\n" + suggestion);
  };

  const formatText = (format: string) => {
    // This would be replaced with actual formatting logic
    console.log(`Applying ${format} formatting`);
  };

  return (
    <Card className="w-full max-w-7xl mx-auto bg-background border-border shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl font-bold">Email Editor</CardTitle>
            <CardDescription>
              Craft your perfect cold email with AI assistance
            </CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleSave}>
              Save Draft
            </Button>
            <Button onClick={handleSend}>
              Send <Send className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="px-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="compose">Compose</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
        </div>

        <CardContent className="p-6">
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">To:</span>
              <div className="flex items-center">
                <Avatar className="h-6 w-6 mr-2">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${recipientName}`}
                  />
                  <AvatarFallback>{recipientName.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>
                  {recipientName}{" "}
                  <span className="text-muted-foreground">
                    &lt;{recipientEmail}&gt;
                  </span>
                </span>
              </div>
            </div>

            <Input
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mb-4"
            />
          </div>

          <TabsContent value="compose" className="mt-0">
            <div className="border rounded-md mb-4">
              <div className="flex items-center p-2 border-b bg-muted/30">
                {/* Text formatting toolbar */}
                <div className="flex space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("bold")}
                  >
                    <Bold className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("italic")}
                  >
                    <Italic className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("underline")}
                  >
                    <Underline className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("link")}
                  >
                    <Link className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => formatText("ordered-list")}
                  >
                    <ListOrdered className="h-4 w-4" />
                  </Button>
                </div>

                <div className="ml-auto flex items-center space-x-1">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Paperclip className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Attach files</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Smile className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Insert emoji</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-primary"
                      >
                        <Wand2 className="h-4 w-4 mr-1" />
                        AI Assist
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                      <div className="space-y-2">
                        <h4 className="font-medium">AI Writing Suggestions</h4>
                        <div className="text-sm text-muted-foreground mb-2">
                          Click on a suggestion to apply it to your email.
                        </div>
                        <div className="space-y-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            className="w-full justify-start text-left"
                            onClick={() =>
                              applySuggestion(
                                "I noticed your recent achievement in...",
                              )
                            }
                          >
                            Add personalized opener
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            className="w-full justify-start text-left"
                            onClick={() =>
                              applySuggestion(
                                "Would you be available for a quick 15-minute call next week?",
                              )
                            }
                          >
                            Add meeting request
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            className="w-full justify-start text-left"
                            onClick={() =>
                              applySuggestion(
                                "Looking forward to your thoughts on this.",
                              )
                            }
                          >
                            Add professional closing
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <Textarea
                placeholder="Write your email content here..."
                value={content}
                onChange={handleContentChange}
                className="min-h-[300px] border-0 focus-visible:ring-0 resize-none p-4"
              />
            </div>

            {/* AI Suggestions */}
            {suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border rounded-md p-4 bg-muted/20"
              >
                <div className="flex items-center mb-2">
                  <Wand2 className="h-4 w-4 mr-2 text-primary" />
                  <h3 className="font-medium">AI Suggestions</h3>
                </div>
                <div className="space-y-2">
                  {suggestions.map((suggestion) => (
                    <div key={suggestion.id} className="flex items-start">
                      {suggestion.type === "warning" ? (
                        <AlertCircle className="h-4 w-4 mr-2 text-amber-500 mt-0.5" />
                      ) : suggestion.type === "positive" ? (
                        <Badge
                          variant="secondary"
                          className="mr-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                        >
                          Good
                        </Badge>
                      ) : (
                        <Type className="h-4 w-4 mr-2 text-blue-500 mt-0.5" />
                      )}
                      <p className="text-sm">{suggestion.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </TabsContent>

          <TabsContent value="preview" className="mt-0">
            <div className="border rounded-md p-4 min-h-[300px]">
              <div className="mb-4">
                <h3 className="font-bold text-lg">
                  {subject || "(No subject)"}
                </h3>
              </div>
              <div className="prose prose-sm max-w-none">
                {content ? (
                  <div className="whitespace-pre-wrap">{content}</div>
                ) : (
                  <p className="text-muted-foreground italic">(No content)</p>
                )}
              </div>
            </div>
          </TabsContent>
        </CardContent>
      </Tabs>

      <CardFooter className="flex justify-between border-t p-6">
        <div className="text-sm text-muted-foreground">
          {content.length} characters · Estimated read time:{" "}
          {Math.max(1, Math.ceil(content.length / 1000))} min
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleSave}>
            Save Draft
          </Button>
          <Button onClick={handleSend}>
            Send <Send className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default EmailEditor;
