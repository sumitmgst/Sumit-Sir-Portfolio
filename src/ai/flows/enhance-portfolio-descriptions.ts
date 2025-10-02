'use server';

/**
 * @fileOverview An AI tool that enhances portfolio piece descriptions.
 *
 * - enhancePortfolioDescription - A function that enhances the description of a portfolio piece.
 */

import {ai} from '@/ai/genkit';
import {
  EnhancePortfolioDescriptionInput,
  EnhancePortfolioDescriptionInputSchema,
  EnhancePortfolioDescriptionOutput,
  EnhancePortfolioDescriptionOutputSchema,
} from '@/ai/schemas/enhance-portfolio-descriptions';

export async function enhancePortfolioDescription(
  input: EnhancePortfolioDescriptionInput
): Promise<EnhancePortfolioDescriptionOutput> {
  return enhancePortfolioDescriptionFlow(input);
}

const enhancePortfolioDescriptionPrompt = ai.definePrompt({
  name: 'enhancePortfolioDescriptionPrompt',
  input: {schema: EnhancePortfolioDescriptionInputSchema},
  output: {schema: EnhancePortfolioDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter specializing in portfolio optimization. Your goal is to enhance the following description of a portfolio piece to better resonate with the target audience.

Original Description: {{{description}}}
Target Audience: {{#if targetAudience}}{{{targetAudience}}}{{else}}General Audience{{/if}}

Instructions:
1.  Improve the tone, clarity, and impact of the description.
2.  Focus on highlighting the key benefits and unique aspects of the portfolio piece.
3.  Tailor the language to appeal to the specified target audience, if provided.
4.  Provide a brief explanation of the changes made and the reasoning behind them.

Output Format:
{
  "enhancedDescription": "",
  "explanation": ""
}
`,
});

const enhancePortfolioDescriptionFlow = ai.defineFlow(
  {
    name: 'enhancePortfolioDescriptionFlow',
    inputSchema: EnhancePortfolioDescriptionInputSchema,
    outputSchema: EnhancePortfolioDescriptionOutputSchema,
  },
  async input => {
    const {output} = await enhancePortfolioDescriptionPrompt(input);
    return output!;
  }
);
