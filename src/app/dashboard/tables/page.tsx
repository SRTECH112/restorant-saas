"use client";

import { useState } from "react";
import useSWR, { mutate } from "swr";
import { fetcher } from "@/lib/fetcher";
import { Plus, Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function TablesPage() {
  const { data: tables } = useSWR("/api/tables", fetcher);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleAddTable(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      await fetch("/api/tables", {
        method: "POST",
        body: JSON.stringify(data),
      });
      mutate("/api/tables");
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
        <h1 className="text-3xl font-bold tracking-tight">Tables</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Table
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {tables?.map((table: any) => (
          <Card key={table.id} className="relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-1 h-full ${
              table.status === 'available' ? 'bg-green-500' : 
              table.status === 'occupied' ? 'bg-red-500' : 'bg-yellow-500'
            }`} />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex justify-between items-center">
                Table {table.name}
                <Badge variant="outline">{table.seats} Seats</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
               <p className="text-sm text-muted-foreground capitalize">Status: {table.status}</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
               <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button>
               <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button>
            </CardFooter>
          </Card>
        ))}
        {!tables?.length && (
           <div className="col-span-full text-center p-8 text-muted-foreground border border-dashed rounded-lg">
             No tables configured. Add one to get started.
           </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Table"
      >
        <form onSubmit={handleAddTable} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Table Name/Number</label>
            <Input name="name" placeholder="e.g. 1, 2, A1, VIP" required />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Seats</label>
            <Input name="seats" type="number" min="1" defaultValue="4" required />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>
            <Select name="status" defaultValue="available">
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="occupied">Occupied</option>
            </Select>
          </div>
          <div className="flex justify-end space-x-2 pt-4">
             <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
             <Button type="submit" disabled={isSubmitting}>Save Table</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
