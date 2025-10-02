/**
 * @fileOverview Schemas for the enhance-portfolio-descriptions flow.
 */

import {z} from 'genkit';

export const EnhancePortfolioDescriptionInputSchema = z.object({
  description: z
    .string()
    .describe('The original description of the portfolio piece.'),
  targetAudience: z
    .string()
    .optional()
    .describe('The target audience for the portfolio.'),
});
export type EnhancePortfolioDescriptionInput = z.infer<
  typeof EnhancePortfolioDescriptionInputSchema
>;

export const EnhancePortfolioDescriptionOutputSchema = z.object({
  enhancedDescription: z
    .string()
    .describe('The enhanced description of the portfolio piece.'),
  explanation: z
    .string()
    .describe('An explanation of the changes made to the description.'),
});
export type EnhancePortfolioDescriptionOutput = z.infer<
  typeof EnhancePortfolioDescriptionOutputSchema
>;
