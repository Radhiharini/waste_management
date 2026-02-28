"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getWasteAnalysis, FormState } from "@/lib/actions";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Wand2, Loader2, Leaf, Recycle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";


const initialState: FormState = {
  message: "",
  analysis: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" /> Analyze Waste
        </>
      )}
    </Button>
  );
}

function CreateListingButton() {
    const { pending } = useFormStatus();
    return (
        <Button size="lg" disabled={pending}>
            {pending ? "Submitting..." : "Create Listing"}
        </Button>
    )
}

export default function CreateListingForm() {
  const [formState, formAction] = useFormState(getWasteAnalysis, initialState);
  const [suggestedCategory, setSuggestedCategory] = useState("");
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);


  useEffect(() => {
    if (formState.message) {
      if(formState.analysis) {
        toast({
          title: "Analysis Complete",
          description: "AI suggestions have been populated.",
        });
        setSuggestedCategory(formState.analysis.suggestedCategory);
      } else if (formState.errors) {
        toast({
            variant: "destructive",
            title: "Validation Error",
            description: formState.errors.wasteDescription?.[0] || 'Please check the form.',
        });
      }
    }
  }, [formState, toast]);

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="font-headline">1. Describe Your Waste</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div>
              <Label htmlFor="waste-description">Waste Description</Label>
              <Textarea
                id="waste-description"
                name="wasteDescription"
                placeholder="e.g., 'A full bin of mixed vegetable peels and fruit scraps from our juice bar, approx 20kg.'"
                className="min-h-[120px]"
                required
              />
              {formState.errors?.wasteDescription && (
                <p className="text-sm text-destructive mt-1">
                  {formState.errors.wasteDescription[0]}
                </p>
              )}
            </div>
            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </div>
        </CardContent>
      </form>

    <form action={() => {
        toast({ title: "Listing Created!", description: "Your waste listing is now live." });
        formRef.current?.reset();
        setSuggestedCategory("");
    }} ref={formRef}>
      <CardHeader>
        <CardTitle className="font-headline">2. Listing Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
            <Label htmlFor="title">Listing Title</Label>
            <Input id="title" name="title" placeholder="e.g., Daily Organic Kitchen Scraps" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="category">Suggested Category</Label>
          <Input id="category" name="category" value={suggestedCategory} onChange={(e) => setSuggestedCategory(e.target.value)} placeholder="AI suggestion will appear here" required />
        </div>
         <div className="grid gap-2">
            <Label htmlFor="quantity">Estimated Quantity</Label>
            <Input id="quantity" name="quantity" placeholder="e.g., 20 kg" required />
        </div>
         <div className="grid gap-2">
            <Label htmlFor="location">Pickup Location</Label>
            <Input id="location" name="location" placeholder="e.g., Near Periyar Bus Stand" required />
        </div>
        
        {formState.analysis && (
          <Alert>
            <AlertTitle className="flex items-center gap-2 font-headline">
              <Wand2 className="h-4 w-4" /> AI Impact Estimate
            </AlertTitle>
            <AlertDescription className="mt-2 space-y-2">
              <div className="flex items-center gap-2">
                <Recycle className="h-4 w-4 text-green-600" />
                <span>
                  Landfill Diversion: <strong>{formState.analysis.landfillDiversionEstimateKg} kg</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-blue-600" />
                <span>
                  CO₂ Reduction: <strong>{formState.analysis.co2ReductionEstimateKg} kg</strong>
                </span>
              </div>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter>
        <CreateListingButton />
      </CardFooter>
      </form>
    </Card>
  );
}
