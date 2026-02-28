"use server";

import { aiPoweredWasteListingAssistant, AiPoweredWasteListingAssistantOutput } from "@/ai/flows/ai-powered-waste-listing-assistant-flow";
import { z } from "zod";

const formSchema = z.object({
  wasteDescription: z
    .string()
    .min(10, "Description must be at least 10 characters long.")
    .max(500, "Description must be 500 characters or less."),
});

export type FormState = {
  message: string;
  analysis: AiPoweredWasteListingAssistantOutput | null;
  errors?: {
    wasteDescription?: string[];
  } | null;
};

export async function getWasteAnalysis(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    wasteDescription: formData.get("wasteDescription"),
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
