"use client";

import Link from "next/link";
import { Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function DashboardTopbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-muted-foreground">Restaurant</span>
          <span className="text-base font-bold leading-none">Luigi&apos;s Trattoria</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="hidden flex-col items-end md:flex">
            <span className="text-sm font-medium">Mario Rossi</span>
            <span className="text-xs text-muted-foreground">Owner</span>
          </div>
          <Button variant="secondary" size="icon" className="rounded-full">
            <User className="h-5 w-5" />
            <span className="sr-only">User menu</span>
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu Overlay - simplified for this task */}
      {isMobileMenuOpen && (
        <div className="absolute inset-x-0 top-16 z-50 border-b bg-background p-4 shadow-lg md:hidden">
          <nav className="grid gap-2">
             <Link href="/dashboard" className="flex items-center p-2 hover:bg-accent rounded-md">Overview</Link>
             <Link href="/dashboard/bookings" className="flex items-center p-2 hover:bg-accent rounded-md">Bookings</Link>
             <Link href="/dashboard/orders" className="flex items-center p-2 hover:bg-accent rounded-md">Orders</Link>
             {/* ... other links */}
             <Link href="/dashboard/settings" className="flex items-center p-2 hover:bg-accent rounded-md">Settings</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
