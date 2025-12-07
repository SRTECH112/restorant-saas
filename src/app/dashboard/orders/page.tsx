"use client";

import useSWR, { mutate } from "swr";
import { fetcher } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Clock } from "lucide-react";

const columns = [
  { id: "new", label: "New", color: "bg-blue-500/10 border-blue-500/20" },
  { id: "in_progress", label: "In Progress", color: "bg-yellow-500/10 border-yellow-500/20" },
  { id: "ready", label: "Ready", color: "bg-green-500/10 border-green-500/20" },
  { id: "completed", label: "Completed", color: "bg-muted/50" },
];

export default function OrdersPage() {
  const { data: orders } = useSWR("/api/orders", fetcher);

  async function updateStatus(id: string, status: string) {
    try {
      await fetch("/api/orders", { // Mock update
         method: 'PUT',
         body: JSON.stringify({ id, status })
      });
      mutate("/api/orders");
    } catch (e) {}
  }

  const getOrdersByStatus = (status: string) => {
    return orders?.filter((order: any) => order.status === status) || [];
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Kitchen Display</h1>
      
      <div className="flex-1 grid grid-cols-4 gap-6 h-full min-h-0 overflow-x-auto pb-4">
        {columns.map((col) => (
          <div key={col.id} className={`flex flex-col rounded-lg border ${col.color} p-4 h-full`}>
            <h3 className="font-semibold mb-4 flex items-center justify-between">
              {col.label}
              <Badge variant="secondary">{getOrdersByStatus(col.id).length}</Badge>
            </h3>
            <div className="flex-1 space-y-4 overflow-y-auto pr-2">
              {getOrdersByStatus(col.id).map((order: any) => (
                <Card key={order.id} className="bg-background shadow-sm">
                  <CardHeader className="p-4 pb-2">
                    <div className="flex justify-between items-start">
                       <span className="font-bold">#{order.id.slice(0, 4)}</span>
                       <span className="text-xs text-muted-foreground">
                         <Clock className="inline h-3 w-3 mr-1" />
                         {order.time}
                       </span>
                    </div>
                    <CardTitle className="text-sm font-medium">Table {order.table}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-2">
                    <ul className="text-sm space-y-1">
                      {order.items.map((item: string, i: number) => (
                        <li key={i} className="text-muted-foreground">• {item}</li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 flex justify-end gap-2">
                    {col.id !== 'completed' && (
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="w-full"
                        onClick={() => {
                          const nextStatus = 
                            col.id === 'new' ? 'in_progress' :
                            col.id === 'in_progress' ? 'ready' : 'completed';
                          updateStatus(order.id, nextStatus);
                        }}
                      >
                        {col.id === 'ready' ? 'Complete' : 'Next'} 
                        {col.id !== 'ready' && <ArrowRight className="ml-2 h-3 w-3" />}
                        {col.id === 'ready' && <Check className="ml-2 h-3 w-3" />}
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
