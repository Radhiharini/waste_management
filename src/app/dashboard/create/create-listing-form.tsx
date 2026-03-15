"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { getWasteAnalysis, FormState } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Leaf, Loader2, Recycle, Wand2 } from "lucide-react";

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

  return <Button size="lg" disabled={pending}>{pending ? "Submitting..." : "Create Listing"}</Button>;
}

export default function CreateListingForm() {
  const [formState, formAction] = useFormState(getWasteAnalysis, initialState);
  const [suggestedCategory, setSuggestedCategory] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      setImagePreview("");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  useEffect(() => {
    if (!formState.message) {
      return;
    }

    if (formState.analysis) {
      toast({
        title: "Analysis Complete",
        description: "Waste type has been detected from your details.",
      });
      setSuggestedCategory(formState.analysis.suggestedCategory);
      return;
    }

    if (formState.errors) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: formState.errors.wasteDescription?.[0] || "Please check the form.",
      });
    }
  }, [formState, toast]);

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="font-headline">1. Upload Waste Picture or Description</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="waste-image">Waste Picture</Label>
              <Input id="waste-image" type="file" accept="image/*" onChange={handleImageChange} />
              <input type="hidden" name="imageDataUri" value={imagePreview} />
            </div>

            {imagePreview ? (
              <div className="space-y-3">
                <img
                  src={imagePreview}
                  alt="Waste preview"
                  className="h-56 w-full rounded-lg border object-cover"
                />
                <div className="rounded-lg border bg-muted/40 px-4 py-3 text-sm">
                  <span className="font-medium">Detected waste type:</span>{" "}
                  {suggestedCategory || "Click Analyze Waste to detect the type from the image."}
                </div>
              </div>
            ) : null}

            <div className="grid gap-2">
              <Label htmlFor="pickup-address">Generator Pickup Address</Label>
              <Textarea
                id="pickup-address"
                name="pickupAddress"
                placeholder="e.g., Back gate, Hotel Prem, West Masi Street, Madurai"
                className="min-h-[90px]"
                required
              />
              <p className="text-xs text-muted-foreground">
                This address is shown below the waste picture so the delivery person knows where to collect the waste.
              </p>
            </div>

            <div>
              <Label htmlFor="waste-description">Waste Description</Label>
              <Textarea
                id="waste-description"
                name="wasteDescription"
                placeholder="e.g., Mixed plastic bottles from our shop, around 15 kg. You can also upload only an image if it is clear."
                className="min-h-[120px]"
              />
              {formState.errors?.wasteDescription ? (
                <p className="mt-1 text-sm text-destructive">
                  {formState.errors.wasteDescription[0]}
                </p>
              ) : null}
            </div>

            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </div>
        </CardContent>
      </form>

      <form
        ref={formRef}
        action={() => {
          toast({ title: "Listing Created!", description: "Your waste listing is now live." });
          formRef.current?.reset();
          setSuggestedCategory("");
          setImagePreview("");
        }}
      >
        <CardHeader>
          <CardTitle className="font-headline">2. Listing Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Listing Title</Label>
            <Input id="title" name="title" placeholder="e.g., Daily Plastic Bottle Collection" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="category">Detected Waste Type</Label>
            <Input
              id="category"
              name="category"
              value={suggestedCategory}
              onChange={(event) => setSuggestedCategory(event.target.value)}
              placeholder="AI suggestion will appear here"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="rate">Rate for Waste</Label>
            <Input id="rate" name="rate" placeholder="e.g., Rs. 12 per kg" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="quantity">Estimated Quantity</Label>
            <Input id="quantity" name="quantity" placeholder="e.g., 20 kg" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="location">Pickup Location</Label>
            <Input id="location" name="location" placeholder="e.g., Near Periyar Bus Stand" required />
          </div>

          {formState.analysis ? (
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
                    CO2 Reduction: <strong>{formState.analysis.co2ReductionEstimateKg} kg</strong>
                  </span>
                </div>
              </AlertDescription>
            </Alert>
          ) : null}
        </CardContent>
        <CardFooter>
          <CreateListingButton />
        </CardFooter>
      </form>
    </Card>
  );
}
