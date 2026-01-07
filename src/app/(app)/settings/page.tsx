import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <PageHeader 
                title="Settings"
                description="Manage your account and application settings."
            />
            <Card>
                <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">User profile and preference settings will be available here in a future update.</p>
                </CardContent>
            </Card>
        </div>
    )
}
