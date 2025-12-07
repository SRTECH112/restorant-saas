"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function WidgetPage({ params }: { params: { slug: string } }) {
  const restaurantName = params.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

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

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-[400px] space-y-6">
        <div className="text-center space-y-1">
          <h1 className="font-bold text-xl">{restaurantName}</h1>
          <p className="text-sm text-muted-foreground">Book a Table</p>
        </div>

        {bookingStatus === 'success' ? (
          <div className="text-center py-8 space-y-4 border rounded-lg p-6 bg-card shadow-sm">
             <div className="mx-auto w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
             </div>
             <h3 className="text-lg font-medium">Confirmed!</h3>
             <p className="text-sm text-muted-foreground">Your table has been reserved.</p>
             <Button variant="outline" onClick={() => setBookingStatus('idle')} className="w-full">New Booking</Button>
          </div>
        ) : (
          <form onSubmit={handleBooking} className="space-y-4 bg-card p-6 rounded-lg border shadow-sm">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase text-muted-foreground">Date</label>
                <Input name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} className="h-9" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase text-muted-foreground">Time</label>
                <Select name="time" defaultValue="19:00" className="h-9">
                   <option value="17:00">5:00 PM</option>
                   <option value="17:30">5:30 PM</option>
                   <option value="18:00">6:00 PM</option>
                   <option value="18:30">6:30 PM</option>
                   <option value="19:00">7:00 PM</option>
                   <option value="19:30">7:30 PM</option>
                   <option value="20:00">8:00 PM</option>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase text-muted-foreground">Guests</label>
              <Select name="guests" defaultValue="2" className="h-9">
                 {[1,2,3,4,5,6,7,8].map(n => (
                   <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                 ))}
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase text-muted-foreground">Your Details</label>
              <Input name="customerName" placeholder="Name" required className="h-9 mb-2" />
              <Input name="email" type="email" placeholder="Email" required className="h-9 mb-2" />
              <Input name="phone" type="tel" placeholder="Phone" required className="h-9" />
            </div>

            {bookingStatus === 'error' && (
               <p className="text-xs text-destructive text-center">Booking failed. Please try again.</p>
            )}

            <Button type="submit" className="w-full" disabled={bookingStatus === 'submitting'}>
              {bookingStatus === 'submitting' ? <LoadingSpinner className="mr-2" /> : "Book Table"}
            </Button>
            
            <div className="text-center pt-2">
               <span className="text-[10px] text-muted-foreground">Powered by Restorant</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
