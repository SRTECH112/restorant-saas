"use client";

import { useState } from "react";
import useSWR, { mutate } from "swr";
import { fetcher } from "@/lib/fetcher";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export default function MenuPage() {
  const { data: menuItems } = useSWR("/api/menu-items", fetcher);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Group items by category
  const groupedItems = menuItems?.reduce((acc: any, item: any) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  async function handleAddItem(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    // Ensure available is boolean
    data.available = "true"; // Default to true for new items

    try {
      await fetch("/api/menu-items", {
        method: "POST",
        body: JSON.stringify(data),
      });
      mutate("/api/menu-items");
      setIsModalOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function toggleAvailability(id: string, currentStatus: boolean) {
     // Optimistic update could be here
     try {
        await fetch(`/api/menu-items`, { // In real app, use PUT /api/menu-items/${id}
           method: 'PUT', // Using PUT to mock update
           body: JSON.stringify({ id, available: !currentStatus })
        });
        mutate("/api/menu-items");
     } catch(e) {}
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Menu</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Item
        </Button>
      </div>

      {groupedItems && Object.keys(groupedItems).map((category) => (
        <div key={category} className="space-y-4">
          <h2 className="text-xl font-semibold capitalize">{category}</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
             {groupedItems[category].map((item: any) => (
               <Card key={item.id}>
                 <CardHeader className="flex flex-row items-start justify-between pb-2">
                   <CardTitle className="text-base font-medium">{item.name}</CardTitle>
                   <Switch 
                     checked={item.available} 
                     onChange={() => toggleAvailability(item.id, item.available)}
                   />
                 </CardHeader>
                 <CardContent>
                   <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                     {item.description || "No description"}
                   </p>
                   <div className="flex items-center gap-2">
                     <span className="text-sm font-medium">$</span>
                     <Input 
                       defaultValue={item.price} 
                       className="h-8 w-24"
                       type="number"
                       step="0.01"
                       onBlur={() => {/* Save price logic */}}
                     />
                   </div>
                 </CardContent>
               </Card>
             ))}
          </div>
        </div>
      ))}

      {!menuItems?.length && (
          <div className="text-center p-8 text-muted-foreground border border-dashed rounded-lg">
            No menu items found. Add one to get started.
          </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Menu Item">
         <form onSubmit={handleAddItem} className="space-y-4">
            <div className="space-y-2">
               <label className="text-sm font-medium">Name</label>
               <Input name="name" placeholder="Margherita Pizza" required />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-medium">Description</label>
               <Input name="description" placeholder="Tomato sauce, mozzarella, basil" />
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <label className="text-sm font-medium">Price ($)</label>
                   <Input name="price" type="number" step="0.01" required />
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium">Category</label>
                   <Select name="category">
                      <option value="starters">Starters</option>
                      <option value="mains">Mains</option>
                      <option value="desserts">Desserts</option>
                      <option value="drinks">Drinks</option>
                   </Select>
                </div>
             </div>
             <div className="flex justify-end space-x-2 pt-4">
                 <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                 <Button type="submit" disabled={isSubmitting}>Save Item</Button>
             </div>
         </form>
      </Modal>
    </div>
  );
}
