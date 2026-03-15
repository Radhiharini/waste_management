"use server";

import { aiPoweredWasteListingAssistant, AiPoweredWasteListingAssistantOutput } from "@/ai/flows/ai-powered-waste-listing-assistant-flow";
import { z } from "zod";

const formSchema = z.object({
  wasteDescription: z
    .string()
    .max(500, "Description must be 500 characters or less.")
    .optional(),
  imageDataUri: z.string().optional(),
}).superRefine((data, ctx) => {
  const description = data.wasteDescription?.trim() || "";
  const hasDescription = description.length >= 10;
  const hasImage = Boolean(data.imageDataUri && data.imageDataUri.trim());

  if (!hasDescription && !hasImage) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["wasteDescription"],
      message: "Add a waste description or upload a waste image.",
    });
  }
});

export type FormState = {
  message: string;
  analysis: AiPoweredWasteListingAssistantOutput | null;
  errors?: {
    wasteDescription?: string[];
    imageDataUri?: string[];
  } | null;
};

export async function getWasteAnalysis(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    wasteDescription: formData.get("wasteDescription"),
    imageDataUri: formData.get("imageDataUri"),
  });

  if (!validatedFields.success) {
    return {
      message: "Invalid input.",
      analysis: null,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const analysis = await aiPoweredWasteListingAssistant(validatedFields.data);
    return {
      message: "Analysis successful.",
      analysis,
      errors: null,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "An error occurred during analysis. Please try again.",
      analysis: null,
      errors: null,
    };
  }
}
