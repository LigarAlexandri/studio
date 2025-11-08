'use server';

/**
 * @fileOverview A flow that generates a buy/sell/hold recommendation for a given stock based on the SAW algorithm.
 *
 * - generateStockRecommendation - A function that generates stock recommendation.
 * - GenerateStockRecommendationInput - The input type for the generateStockRecommendation function.
 * - GenerateStockRecommendationOutput - The return type for the generateStockRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStockRecommendationInputSchema = z.object({
  stockData: z.string().describe('Real-time data for the Indonesian Palm Oil stock, including price, volume, etc.'),
  sawAlgorithmOutput: z.string().describe('The output from the SAW algorithm, including the final score.'),
});
export type GenerateStockRecommendationInput = z.infer<typeof GenerateStockRecommendationInputSchema>;

const GenerateStockRecommendationOutputSchema = z.object({
  recommendation: z.string().describe('A buy/sell/hold recommendation for the stock.'),
  reasoning: z.string().describe('The reasoning behind the recommendation.'),
});
export type GenerateStockRecommendationOutput = z.infer<typeof GenerateStockRecommendationOutputSchema>;

export async function generateStockRecommendation(input: GenerateStockRecommendationInput): Promise<GenerateStockRecommendationOutput> {
  return generateStockRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStockRecommendationPrompt',
  input: {schema: GenerateStockRecommendationInputSchema},
  output: {schema: GenerateStockRecommendationOutputSchema},
  prompt: `You are an expert financial advisor specializing in Indonesian Palm Oil stocks. Based on the provided real-time stock data and the output of the Simple Additive Weighting (SAW) algorithm, provide a clear buy/sell/hold recommendation.

Stock Data: {{{stockData}}}
SAW Algorithm Output: {{{sawAlgorithmOutput}}}

Consider both the stock data and the SAW algorithm output when making your recommendation. Provide a brief explanation of your reasoning.

Follow the format:
Recommendation: [Buy/Sell/Hold]
Reasoning: [Explanation]`,
});

const generateStockRecommendationFlow = ai.defineFlow(
  {
    name: 'generateStockRecommendationFlow',
    inputSchema: GenerateStockRecommendationInputSchema,
    outputSchema: GenerateStockRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
