"use client";

import { useState } from "react";
import useSWR, { mutate } from "swr";
import { fetcher } from "@/lib/fetcher";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DatePicker } from "@/components/ui/date-picker";

export default function BookingsPage() {
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: bookings, error } = useSWR(`/api/bookings?date=${date}`, fetcher);

  async function handleAddBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      await fetch("/api/bookings", {
        method: "POST",
        body: JSON.stringify(data),
      });
      mutate(`/api/bookings?date=${date}`);
      setIsModalOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Bookings</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Booking
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <div className="w-[240px]">
           <DatePicker 
             value={date} 
             onChange={(e) => setDate(e.target.value)} 
           />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bookings for {format(new Date(date), "MMMM d, yyyy")}</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Guests</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings?.map((booking: any) => (
                <TableRow key={booking.id}>
                  <TableCell>{booking.time}</TableCell>
                  <TableCell>{booking.customerName}</TableCell>
                  <TableCell>{booking.guests}</TableCell>
                  <TableCell>
                    <Badge variant={booking.status === 'confirmed' ? 'success' : 'default'}>
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </TableCell>
                </TableRow>
              ))}
              {!bookings?.length && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    No bookings found for this date.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="New Booking"
      >
        <form onSubmit={handleAddBooking} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Date</label>
              <Input name="date" type="date" defaultValue={date} required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Time</label>
              <Input name="time" type="time" required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Customer Name</label>
            <Input name="customerName" placeholder="John Doe" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Guests</label>
              <Input name="guests" type="number" min="1" defaultValue="2" required />
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Create Booking"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
