import React, { useState } from "react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
    Settings,
    User,
    Mail,
    Bell,
    Shield,
    CreditCard,
    Palette,
    Globe,
    Key,
    Trash2,
    Save,
    Eye,
    EyeOff,
    Plus,
    X,
    Check,
    AlertTriangle,
} from "lucide-react";

const SettingsOverview = () => {
    const [activeTab, setActiveTab] = useState("profile");
    const [showPassword, setShowPassword] = useState(false);
    const [emailSignatures, setEmailSignatures] = useState([
        {
            id: 1,
            name: "Professional",
            content: "Best regards,\nJohn Doe\nSenior Marketing Manager\nPeanechMail Inc.",
            isDefault: true,
        },
        {
            id: 2,
            name: "Casual",
            content: "Thanks,\nJohn",
            isDefault: false,
        },
    ]);

    // Profile Settings State
    const [profileSettings, setProfileSettings] = useState({
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@peanechmail.com",
        company: "PeanechMail Inc.",
        timezone: "America/New_York",
        language: "en",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=john",
    });

    // Email Settings State
    const [emailSettings, setEmailSettings] = useState({
        defaultFromName: "John Doe",
        defaultFromEmail: "john.doe@peanechmail.com",
        replyToEmail: "john.doe@peanechmail.com",
        trackOpens: true,
        trackClicks: true,
        enableUnsubscribeLink: true,
        autoArchiveReplies: false,
        defaultSignature: 1,
    });

    // Notification Settings State
    const [notificationSettings, setNotificationSettings] = useState({
        emailNotifications: true,
        pushNotifications: false,
        campaignCompleted: true,
        newReplies: true,
        weeklyReports: true,
        securityAlerts: true,
        marketingUpdates: false,
    });

    // Security Settings State
    const [securitySettings, setSecuritySettings] = useState({
        twoFactorEnabled: false,
        loginNotifications: true,
        sessionTimeout: 30,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    // API Keys State
    const [apiKeys, setApiKeys] = useState([
        {
            id: 1,
            name: "Production API",
            key: "pk_live_51H7...****...vJxK",
            created: "2024-01-15",
            lastUsed: "2024-12-20",
            permissions: ["read", "write"],
        },
        {
            id: 2,
            name: "Development API",
            key: "pk_test_51H7...****...mNpL",
            created: "2024-01-10",
            lastUsed: "2024-12-18",
            permissions: ["read"],
        },
    ]);

    const handleProfileUpdate = () => {
        // Handle profile update logic
        console.log("Profile updated:", profileSettings);
    };

    const handleEmailSettingsUpdate = () => {
        // Handle email settings update logic
        console.log("Email settings updated:", emailSettings);
    };

    const handleNotificationUpdate = () => {
        // Handle notification settings update logic
        console.log("Notification settings updated:", notificationSettings);
    };

    const handleSecurityUpdate = () => {
        // Handle security settings update logic
        console.log("Security settings updated:", securitySettings);
    };

    const handlePasswordChange = () => {
        if (securitySettings.newPassword !== securitySettings.confirmPassword) {
            alert("Passwords don't match!");
            return;
        }
        // Handle password change logic
        console.log("Password changed");
        setSecuritySettings(prev => ({
            ...prev,
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        }));
    };

    const addEmailSignature = () => {
        const newSignature = {
            id: Date.now(),
            name: "New Signature",
            content: "",
            isDefault: false,
        };
        setEmailSignatures([...emailSignatures, newSignature]);
    };

    const deleteEmailSignature = (id: number) => {
        setEmailSignatures(emailSignatures.filter(sig => sig.id !== id));
    };

    const generateApiKey = () => {
        const newKey = {
            id: Date.now(),
            name: "New API Key",
            key: `pk_${Math.random().toString(36).substr(2, 16)}...****...${Math.random().toString(36).substr(2, 4)}`,
            created: new Date().toISOString().split('T')[0],
            lastUsed: "Never",
            permissions: ["read"],
        };
        setApiKeys([...apiKeys, newKey]);
    };

    const revokeApiKey = (id: number) => {
        setApiKeys(apiKeys.filter(key => key.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Settings</h1>
                    <p className="text-muted-foreground">
                        Manage your account settings and preferences
                    </p>
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-6">
                    <TabsTrigger value="profile" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Profile
                    </TabsTrigger>
                    <TabsTrigger value="email" className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Email
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="flex items-center gap-2">
                        <Bell className="h-4 w-4" />
                        Notifications
                    </TabsTrigger>
                    <TabsTrigger value="security" className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        Security
                    </TabsTrigger>
                    <TabsTrigger value="api" className="flex items-center gap-2">
                        <Key className="h-4 w-4" />
                        API Keys
                    </TabsTrigger>
                    <TabsTrigger value="billing" className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        Billing
                    </TabsTrigger>
                </TabsList>

                {/* Profile Settings */}
                <TabsContent value="profile" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Profile Information</CardTitle>
                            <CardDescription>
                                Update your personal information and preferences
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center space-x-4">
                                <Avatar className="h-20 w-20">
                                    <AvatarImage src={profileSettings.avatar} alt="Profile" />
                                    <AvatarFallback>
                                        {profileSettings.firstName[0]}{profileSettings.lastName[0]}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <Button variant="outline">Change Avatar</Button>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Recommended: Square image, at least 200x200px
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input
                                        id="firstName"
                                        value={profileSettings.firstName}
                                        onChange={(e) => setProfileSettings(prev => ({
                                            ...prev,
                                            firstName: e.target.value
                                        }))}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input
                                        id="lastName"
                                        value={profileSettings.lastName}
                                        onChange={(e) => setProfileSettings(prev => ({
                                            ...prev,
                                            lastName: e.target.value
                                        }))}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={profileSettings.email}
                                        onChange={(e) => setProfileSettings(prev => ({
                                            ...prev,
                                            email: e.target.value
                                        }))}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="company">Company</Label>
                                    <Input
                                        id="company"
                                        value={profileSettings.company}
                                        onChange={(e) => setProfileSettings(prev => ({
                                            ...prev,
                                            company: e.target.value
                                        }))}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="timezone">Timezone</Label>
                                    <Select
                                        value={profileSettings.timezone}
                                        onValueChange={(value) => setProfileSettings(prev => ({
                                            ...prev,
                                            timezone: value
                                        }))}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="America/New_York">Eastern Time</SelectItem>
                                            <SelectItem value="America/Chicago">Central Time</SelectItem>
                                            <SelectItem value="America/Denver">Mountain Time</SelectItem>
                                            <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                                            <SelectItem value="Europe/London">London</SelectItem>
                                            <SelectItem value="Europe/Paris">Paris</SelectItem>
                                            <SelectItem value="Asia/Tokyo">Tokyo</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label htmlFor="language">Language</Label>
                                    <Select
                                        value={profileSettings.language}
                                        onValueChange={(value) => setProfileSettings(prev => ({
                                            ...prev,
                                            language: value
                                        }))}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="en">English</SelectItem>
                                            <SelectItem value="es">Spanish</SelectItem>
                                            <SelectItem value="fr">French</SelectItem>
                                            <SelectItem value="de">German</SelectItem>
                                            <SelectItem value="ja">Japanese</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Button onClick={handleProfileUpdate}>
                                    <Save className="mr-2 h-4 w-4" />
                                    Save Changes
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Email Settings */}
                <TabsContent value="email" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Email Configuration</CardTitle>
                            <CardDescription>
                                Configure your email sending preferences and signatures
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="defaultFromName">Default From Name</Label>
                                    <Input
                                        id="defaultFromName"
                                        value={emailSettings.defaultFromName}
                                        onChange={(e) => setEmailSettings(prev => ({
                                            ...prev,
                                            defaultFromName: e.target.value
                                        }))}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="defaultFromEmail">Default From Email</Label>
                                    <Input
                                        id="defaultFromEmail"
                                        type="email"
                                        value={emailSettings.defaultFromEmail}
                                        onChange={(e) => setEmailSettings(prev => ({
                                            ...prev,
                                            defaultFromEmail: e.target.value
                                        }))}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <Label htmlFor="replyToEmail">Reply-To Email</Label>
                                    <Input
                                        id="replyToEmail"
                                        type="email"
                                        value={emailSettings.replyToEmail}
                                        onChange={(e) => setEmailSettings(prev => ({
                                            ...prev,
                                            replyToEmail: e.target.value
                                        }))}
                                    />
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Tracking & Analytics</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Track Email Opens</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Track when recipients open your emails
                                            </p>
                                        </div>
                                        <Switch
                                            checked={emailSettings.trackOpens}
                                            onCheckedChange={(checked) => setEmailSettings(prev => ({
                                                ...prev,
                                                trackOpens: checked
                                            }))}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Track Link Clicks</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Track when recipients click links in your emails
                                            </p>
                                        </div>
                                        <Switch
                                            checked={emailSettings.trackClicks}
                                            onCheckedChange={(checked) => setEmailSettings(prev => ({
                                                ...prev,
                                                trackClicks: checked
                                            }))}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Include Unsubscribe Link</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Automatically add unsubscribe links to emails
                                            </p>
                                        </div>
                                        <Switch
                                            checked={emailSettings.enableUnsubscribeLink}
                                            onCheckedChange={(checked) => setEmailSettings(prev => ({
                                                ...prev,
                                                enableUnsubscribeLink: checked
                                            }))}
                                        />
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-medium">Email Signatures</h3>
                                    <Button onClick={addEmailSignature} size="sm">
                                        <Plus className="mr-2 h-4 w-4" />
                                        Add Signature
                                    </Button>
                                </div>
                                <div className="space-y-3">
                                    {emailSignatures.map((signature) => (
                                        <Card key={signature.id} className="p-4">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1 space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <Input
                                                            value={signature.name}
                                                            onChange={(e) => setEmailSignatures(prev =>
                                                                prev.map(sig => sig.id === signature.id
                                                                    ? { ...sig, name: e.target.value }
                                                                    : sig
                                                                )
                                                            )}
                                                            className="w-48"
                                                        />
                                                        {signature.isDefault && (
                                                            <Badge variant="secondary">Default</Badge>
                                                        )}
                                                    </div>
                                                    <Textarea
                                                        value={signature.content}
                                                        onChange={(e) => setEmailSignatures(prev =>
                                                            prev.map(sig => sig.id === signature.id
                                                                ? { ...sig, content: e.target.value }
                                                                : sig
                                                            )
                                                        )}
                                                        placeholder="Enter your email signature..."
                                                        className="min-h-[80px]"
                                                    />
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => deleteEmailSignature(signature.id)}
                                                    className="ml-2"
                                                >
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Button onClick={handleEmailSettingsUpdate}>
                                    <Save className="mr-2 h-4 w-4" />
                                    Save Email Settings
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Notification Settings */}
                <TabsContent value="notifications" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Notification Preferences</CardTitle>
                            <CardDescription>
                                Choose how you want to be notified about important events
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Notification Channels</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Email Notifications</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Receive notifications via email
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notificationSettings.emailNotifications}
                                            onCheckedChange={(checked) => setNotificationSettings(prev => ({
                                                ...prev,
                                                emailNotifications: checked
                                            }))}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Push Notifications</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Receive push notifications in your browser
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notificationSettings.pushNotifications}
                                            onCheckedChange={(checked) => setNotificationSettings(prev => ({
                                                ...prev,
                                                pushNotifications: checked
                                            }))}
                                        />
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Event Notifications</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Campaign Completed</Label>
                                            <p className="text-sm text-muted-foreground">
                                                When your email campaigns finish sending
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notificationSettings.campaignCompleted}
                                            onCheckedChange={(checked) => setNotificationSettings(prev => ({
                                                ...prev,
                                                campaignCompleted: checked
                                            }))}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>New Replies</Label>
                                            <p className="text-sm text-muted-foreground">
                                                When someone replies to your emails
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notificationSettings.newReplies}
                                            onCheckedChange={(checked) => setNotificationSettings(prev => ({
                                                ...prev,
                                                newReplies: checked
                                            }))}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Weekly Reports</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Weekly summary of your campaign performance
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notificationSettings.weeklyReports}
                                            onCheckedChange={(checked) => setNotificationSettings(prev => ({
                                                ...prev,
                                                weeklyReports: checked
                                            }))}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Security Alerts</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Important security notifications
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notificationSettings.securityAlerts}
                                            onCheckedChange={(checked) => setNotificationSettings(prev => ({
                                                ...prev,
                                                securityAlerts: checked
                                            }))}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Marketing Updates</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Product updates and marketing communications
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notificationSettings.marketingUpdates}
                                            onCheckedChange={(checked) => setNotificationSettings(prev => ({
                                                ...prev,
                                                marketingUpdates: checked
                                            }))}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Button onClick={handleNotificationUpdate}>
                                    <Save className="mr-2 h-4 w-4" />
                                    Save Notification Settings
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Security Settings */}
                <TabsContent value="security" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Security Settings</CardTitle>
                            <CardDescription>
                                Manage your account security and authentication preferences
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Authentication</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Two-Factor Authentication</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Add an extra layer of security to your account
                                            </p>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Switch
                                                checked={securitySettings.twoFactorEnabled}
                                                onCheckedChange={(checked) => setSecuritySettings(prev => ({
                                                    ...prev,
                                                    twoFactorEnabled: checked
                                                }))}
                                            />
                                            {securitySettings.twoFactorEnabled && (
                                                <Badge variant="secondary">Enabled</Badge>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label>Login Notifications</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Get notified when someone logs into your account
                                            </p>
                                        </div>
                                        <Switch
                                            checked={securitySettings.loginNotifications}
                                            onCheckedChange={(checked) => setSecuritySettings(prev => ({
                                                ...prev,
                                                loginNotifications: checked
                                            }))}
                                        />
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Session Management</h3>
                                <div>
                                    <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                                    <Select
                                        value={securitySettings.sessionTimeout.toString()}
                                        onValueChange={(value) => setSecuritySettings(prev => ({
                                            ...prev,
                                            sessionTimeout: parseInt(value)
                                        }))}
                                    >
                                        <SelectTrigger className="w-48">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="15">15 minutes</SelectItem>
                                            <SelectItem value="30">30 minutes</SelectItem>
                                            <SelectItem value="60">1 hour</SelectItem>
                                            <SelectItem value="120">2 hours</SelectItem>
                                            <SelectItem value="480">8 hours</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Change Password</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <Label htmlFor="currentPassword">Current Password</Label>
                                        <div className="relative">
                                            <Input
                                                id="currentPassword"
                                                type={showPassword ? "text" : "password"}
                                                value={securitySettings.currentPassword}
                                                onChange={(e) => setSecuritySettings(prev => ({
                                                    ...prev,
                                                    currentPassword: e.target.value
                                                }))}
                                            />
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                    <div>
                                        <Label htmlFor="newPassword">New Password</Label>
                                        <Input
                                            id="newPassword"
                                            type="password"
                                            value={securitySettings.newPassword}
                                            onChange={(e) => setSecuritySettings(prev => ({
                                                ...prev,
                                                newPassword: e.target.value
                                            }))}
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="confirmPassword">Confirm New Password</Label>
                                        <Input
                                            id="confirmPassword"
                                            type="password"
                                            value={securitySettings.confirmPassword}
                                            onChange={(e) => setSecuritySettings(prev => ({
                                                ...prev,
                                                confirmPassword: e.target.value
                                            }))}
                                        />
                                    </div>
                                </div>
                                <Button onClick={handlePasswordChange} className="w-fit">
                                    Update Password
                                </Button>
                            </div>

                            <div className="flex justify-end">
                                <Button onClick={handleSecurityUpdate}>
                                    <Save className="mr-2 h-4 w-4" />
                                    Save Security Settings
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* API Keys */}
                <TabsContent value="api" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>API Keys</CardTitle>
                                    <CardDescription>
                                        Manage your API keys for integrations and third-party access
                                    </CardDescription>
                                </div>
                                <Button onClick={generateApiKey}>
                                    <Plus className="mr-2 h-4 w-4" />
                                    Generate New Key
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {apiKeys.map((key) => (
                                    <Card key={key.id} className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-2">
                                                <div className="flex items-center space-x-2">
                                                    <h4 className="font-medium">{key.name}</h4>
                                                    <div className="flex space-x-1">
                                                        {key.permissions.map((permission) => (
                                                            <Badge key={permission} variant="secondary" className="text-xs">
                                                                {permission}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                                    <span>Created: {key.created}</span>
                                                    <span>Last used: {key.lastUsed}</span>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <code className="px-2 py-1 bg-muted rounded text-sm">
                                                        {key.key}
                                                    </code>
                                                    <Button variant="ghost" size="sm">
                                                        Copy
                                                    </Button>
                                                </div>
                                            </div>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="ghost" size="sm">
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Revoke API Key</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            Are you sure you want to revoke this API key? This action cannot be undone
                                                            and will immediately disable all applications using this key.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction
                                                            onClick={() => revokeApiKey(key.id)}
                                                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                        >
                                                            Revoke Key
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </Card>
                                ))}
                            </div>

                            {apiKeys.length === 0 && (
                                <div className="text-center py-8">
                                    <Key className="mx-auto h-12 w-12 text-muted-foreground" />
                                    <h3 className="mt-4 text-lg font-semibold">No API Keys</h3>
                                    <p className="text-muted-foreground">
                                        Generate your first API key to start integrating with our platform
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Billing */}
                <TabsContent value="billing" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Billing & Subscription</CardTitle>
                            <CardDescription>
                                Manage your subscription and billing information
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between p-4 border rounded-lg">
                                <div>
                                    <h3 className="font-semibold">Professional Plan</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Up to 10,000 emails per month
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold">$49</p>
                                    <p className="text-sm text-muted-foreground">per month</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Usage This Month</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Emails Sent</span>
                                        <span>7,450 / 10,000</span>
                                    </div>
                                    <div className="w-full bg-secondary rounded-full h-2">
                                        <div
                                            className="bg-primary h-2 rounded-full"
                                            style={{ width: "74.5%" }}
                                        ></div>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Payment Method</h3>
                                <div className="flex items-center space-x-4 p-4 border rounded-lg">
                                    <CreditCard className="h-8 w-8" />
                                    <div>
                                        <p className="font-medium">**** **** **** 4242</p>
                                        <p className="text-sm text-muted-foreground">Expires 12/25</p>
                                    </div>
                                    <Button variant="outline" className="ml-auto">
                                        Update
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Billing History</h3>
                                <div className="space-y-2">
                                    {[
                                        { date: "Dec 1, 2024", amount: "$49.00", status: "Paid" },
                                        { date: "Nov 1, 2024", amount: "$49.00", status: "Paid" },
                                        { date: "Oct 1, 2024", amount: "$49.00", status: "Paid" },
                                    ].map((invoice, index) => (
                                        <div key={index} className="flex items-center justify-between p-3 border rounded">
                                            <div>
                                                <p className="font-medium">{invoice.date}</p>
                                                <p className="text-sm text-muted-foreground">Professional Plan</p>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                <span className="font-medium">{invoice.amount}</span>
                                                <Badge variant="secondary">
                                                    <Check className="mr-1 h-3 w-3" />
                                                    {invoice.status}
                                                </Badge>
                                                <Button variant="ghost" size="sm">
                                                    Download
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between">
                                <Button variant="outline">
                                    Cancel Subscription
                                </Button>
                                <Button>
                                    Upgrade Plan
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default SettingsOverview;
