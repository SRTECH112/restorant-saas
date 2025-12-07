"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Growth",
    price: "$29",
    description: "All-in-one restaurant management",
    features: [
      "CRM & Customer Management",
      "Inventory Control",
      "Orders Board",
      "Staff Accounts",
      "Unlimited Online Bookings",
      "Menu Management",
      "Booking Notifications"
    ],
    id: "price_growth"
  }
];

export default function BillingPage() {
  const { data: subscription } = useSWR("/api/subscriptions/me", fetcher);
  const currentPlanId = subscription?.planId || "free";

  async function handleUpgrade(priceId: string) {
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        body: JSON.stringify({ priceId }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else alert("Checkout flow initiated (mock)");
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Billing & Subscription</h1>
        <p className="text-muted-foreground">Manage your plan and add-on services.</p>
      </div>

      <Card className="bg-muted/50 border-dashed">
         <CardHeader>
            <CardTitle className="text-lg">Current Plan</CardTitle>
         </CardHeader>
         <CardContent className="flex items-center justify-between">
            <div className="flex items-center gap-2">
               <span className="font-bold text-xl capitalize">{subscription?.status || "No active plan"}</span>
               <Badge variant={subscription?.status === 'active' ? 'default' : 'outline'} className="bg-black hover:bg-black/90">
                  {subscription?.status || 'Inactive'}
               </Badge>
            </div>
            <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">Manage Subscription</Button>
         </CardContent>
      </Card>

      <div className="space-y-8 pt-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Subscription Plan</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => {
               const isCurrent = currentPlanId === plan.id;
               return (
                <Card key={plan.id} className={`flex flex-col ${isCurrent ? 'border-2 border-black shadow-lg' : 'border-slate-200'}`}>
                  <CardHeader>
                    <CardTitle>{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="text-3xl font-bold mb-6">{plan.price}<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                    <ul className="space-y-2 text-sm">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center">
                          <Check className="mr-2 h-4 w-4 text-black" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className={`w-full ${isCurrent ? '' : 'bg-black hover:bg-black/90 text-white'}`}
                      variant={isCurrent ? "outline" : "default"}
                      disabled={isCurrent}
                      onClick={() => handleUpgrade(plan.id)}
                    >
                      {isCurrent ? "Current Plan" : `Subscribe to ${plan.name}`}
                    </Button>
                  </CardFooter>
                </Card>
               );
            })}
          </div>
        </div>

        <div>
           <h2 className="text-xl font-semibold mb-4">Optional One-Time Services</h2>
           <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-slate-200">
                 <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                       <CardTitle className="text-base">Website Setup</CardTitle>
                       <span className="font-bold">$49–$99</span>
                    </div>
                    <CardDescription>We build your booking site for you.</CardDescription>
                 </CardHeader>
                 <CardFooter>
                    <Button variant="outline" className="w-full">Contact Sales</Button>
                 </CardFooter>
              </Card>
              <Card className="border-slate-200">
                 <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                       <CardTitle className="text-base">Menu Redesign</CardTitle>
                       <span className="font-bold">$29</span>
                    </div>
                    <CardDescription>Digitization of your menu.</CardDescription>
                 </CardHeader>
                 <CardFooter>
                    <Button variant="outline" className="w-full">Contact Sales</Button>
                 </CardFooter>
              </Card>
              <Card className="border-slate-200">
                 <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                       <CardTitle className="text-base">Custom Branding</CardTitle>
                       <span className="font-bold">$59</span>
                    </div>
                    <CardDescription>Logo & color theme setup.</CardDescription>
                 </CardHeader>
                 <CardFooter>
                    <Button variant="outline" className="w-full">Contact Sales</Button>
                 </CardFooter>
              </Card>
           </div>
        </div>
      </div>
    </div>
  );
}
