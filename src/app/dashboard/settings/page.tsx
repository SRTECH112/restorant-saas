"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Restaurant Details</CardTitle>
          <CardDescription>Update your restaurant information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                 <label className="text-sm font-medium">Restaurant Name</label>
                 <Input defaultValue="Luigi's Trattoria" />
              </div>
              <div className="space-y-2">
                 <label className="text-sm font-medium">Email</label>
                 <Input defaultValue="mario@example.com" />
              </div>
           </div>
           <div className="space-y-2">
              <label className="text-sm font-medium">Address</label>
              <Input defaultValue="123 Pasta Way, Rome" />
           </div>
        </CardContent>
        <CardFooter>
           <Button>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
