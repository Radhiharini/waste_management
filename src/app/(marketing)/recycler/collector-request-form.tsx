"use client";

import { useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function CollectorRequestForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  return (
    <Card>
      <form
        ref={formRef}
        action={() => {
          toast({
            title: "Request submitted",
            description: "Your waste requirement has been shared successfully.",
          });
          formRef.current?.reset();
        }}
      >
        <CardHeader>
          <CardTitle className="font-headline">Collector Waste Request</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="waste-needed">What waste do you need?</Label>
            <Textarea
              id="waste-needed"
              name="wasteNeeded"
              placeholder="e.g., Need clean cardboard, PET bottles, and food waste for composting."
              className="min-h-[120px]"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="preferred-quantity">Preferred quantity</Label>
            <Input
              id="preferred-quantity"
              name="preferredQuantity"
              placeholder="e.g., 50 kg per day"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="delivery-address">Collector Delivery Address</Label>
            <Textarea
              id="delivery-address"
              name="deliveryAddress"
              placeholder="e.g., Priya Recycling Yard, Anna Nagar Main Road, Madurai"
              className="min-h-[90px]"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="collector-contact">Contact number</Label>
            <Input
              id="collector-contact"
              name="collectorContact"
              placeholder="e.g., +91 98765 43210"
              required
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button size="lg" type="submit">
            Submit Request
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
