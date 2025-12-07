"use client";

import { useState } from "react";
import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function PublicRestaurantPage({ params }: { params: { slug: string } }) {
  // Mocking restaurant info fetch or using slug
  const restaurantName = params.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  
  const { data: menuItems, error: menuError } = useSWR("/api/menu-items", fetcher);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Group items
  const groupedItems = menuItems?.reduce((acc: any, item: any) => {
    if (!item.available) return acc;
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  async function handleBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBookingStatus('submitting');
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setBookingStatus('success');
    } catch (e) {
      setBookingStatus('error');
    }
  }

  if (!menuItems && !menuError) {
    return <div className="flex h-screen items-center justify-center"><LoadingSpinner className="h-8 w-8" /></div>;
  }

  return (
    <div className="min-h-screen bg-background pb-10">
      {/* Header */}
      <header className="bg-primary py-12 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">{restaurantName}</h1>
          <p className="text-lg opacity-90">Fine Dining & Authentic Flavors</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 grid gap-8 lg:grid-cols-3">
        {/* Menu Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-2">
             <h2 className="text-2xl font-bold tracking-tight">Our Menu</h2>
             <p className="text-muted-foreground">Freshly prepared dishes for you.</p>
          </div>

          {groupedItems && Object.keys(groupedItems).map((category) => (
            <Card key={category} className="overflow-hidden border-none shadow-none bg-transparent">
              <div className="mb-4 border-b pb-2">
                 <h3 className="text-xl font-semibold capitalize">{category}</h3>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {groupedItems[category].map((item: any) => (
                  <div key={item.id} className="flex justify-between items-start gap-4 p-4 rounded-lg border bg-card text-card-foreground shadow-sm">
                    <div className="space-y-1">
                      <h4 className="font-medium leading-none">{item.name}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                    </div>
                    <div className="font-bold whitespace-nowrap">${item.price}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Booking Form Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-8 shadow-lg border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle>Reserve a Table</CardTitle>
              <CardDescription>Book your spot at {restaurantName} now.</CardDescription>
            </CardHeader>
            <CardContent>
              {bookingStatus === 'success' ? (
                <div className="text-center py-8 space-y-4">
                   <div className="mx-auto w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                   </div>
                   <h3 className="text-lg font-medium">Booking Confirmed!</h3>
                   <p className="text-sm text-muted-foreground">We look forward to seeing you.</p>
                   <Button variant="outline" onClick={() => setBookingStatus('idle')} className="w-full">Make another booking</Button>
                </div>
              ) : (
                <form onSubmit={handleBooking} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date</label>
                    <Input name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Time</label>
                    <Select name="time" defaultValue="19:00">
                       <option value="17:00">5:00 PM</option>
                       <option value="17:30">5:30 PM</option>
                       <option value="18:00">6:00 PM</option>
                       <option value="18:30">6:30 PM</option>
                       <option value="19:00">7:00 PM</option>
                       <option value="19:30">7:30 PM</option>
                       <option value="20:00">8:00 PM</option>
                       <option value="20:30">8:30 PM</option>
                       <option value="21:00">9:00 PM</option>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Guests</label>
                    <Select name="guests" defaultValue="2">
                       {[1,2,3,4,5,6,7,8].map(n => (
                         <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                       ))}
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <Input name="customerName" placeholder="Your Name" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input name="email" type="email" placeholder="you@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input name="phone" type="tel" placeholder="+1 234 567 8900" required />
                  </div>
                  {bookingStatus === 'error' && (
                     <p className="text-sm text-destructive">Something went wrong. Please try again.</p>
                  )}
                  <Button type="submit" className="w-full" disabled={bookingStatus === 'submitting'}>
                    {bookingStatus === 'submitting' && <LoadingSpinner className="mr-2" />}
                    Confirm Reservation
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
