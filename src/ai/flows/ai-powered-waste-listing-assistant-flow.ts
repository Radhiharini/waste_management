'use server';
/**
 * @fileOverview Provides an AI-powered assistant to help waste generators categorize waste
 * and estimate environmental benefits for their listings.
 *
 * - aiPoweredWasteListingAssistant - A function that processes a waste description to suggest
 *   a category and estimate environmental impacts.
 * - AiPoweredWasteListingAssistantInput - The input type for the aiPoweredWasteListingAssistant function.
 * - AiPoweredWasteListingAssistantOutput - The return type for the aiPoweredWasteListingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredWasteListingAssistantInputSchema = z.object({
  wasteDescription: z
    .string()
    .describe(
      'A detailed description of the waste, including type, estimated quantity, and any relevant conditions.'
    ),
});
export type AiPoweredWasteListingAssistantInput = z.infer<
  typeof AiPoweredWasteListingAssistantInputSchema
>;

const AiPoweredWasteListingAssistantOutputSchema = z.object({
  suggestedCategory: z
    .string()
    .describe(
      "The suggested category for the waste (e.g., 'Recyclable - Paper', 'Organic - Food Waste', 'Recyclable - Plastic', 'Recyclable - Glass', 'Recyclable - Metal', 'Organic - Yard Waste')."
    ),
  co2ReductionEstimateKg: z
    .number()
    .describe(
      'The estimated CO2 reduction in kilograms if this waste is properly recycled or composted.'
    ),
  landfillDiversionEstimateKg: z
    .number()
    .describe(
      'The estimated amount of waste diverted from landfill in kilograms if this waste is properly recycled or composted.'
    ),
});
export type AiPoweredWasteListingAssistantOutput = z.infer<
  typeof AiPoweredWasteListingAssistantOutputSchema
>;

export async function aiPoweredWasteListingAssistant(
  input: AiPoweredWasteListingAssistantInput
): Promise<AiPoweredWasteListingAssistantOutput> {
  return aiPoweredWasteListingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'wasteListingAssistantPrompt',
  input: {schema: AiPoweredWasteListingAssistantInputSchema},
  output: {schema: AiPoweredWasteListingAssistantOutputSchema},
  prompt: `You are an expert waste management and environmental impact assistant for the EcoShift application.
Your task is to analyze a user's waste description, categorize it accurately for recycling or composting, and provide estimated environmental benefits.

When providing estimates for CO2 reduction and landfill diversion, consider common waste quantities for the described item and provide reasonable, positive numerical values. Assume successful recycling or composting.

Here are some example categories you should aim for:
- Recyclable - Paper
- Recyclable - Plastic
- Recyclable - Glass
- Recyclable - Metal
- Organic - Food Waste
- Organic - Yard Waste

Waste Description: {{{wasteDescription}}}`,
});

const aiPoweredWasteListingAssistantFlow = ai.defineFlow(
  {
    name: 'aiPoweredWasteListingAssistantFlow',
    inputSchema: AiPoweredWasteListingAssistantInputSchema,
    outputSchema: AiPoweredWasteListingAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
