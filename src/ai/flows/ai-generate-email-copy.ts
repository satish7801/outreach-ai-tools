'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating email copy and subject lines using AI.
 *
 * generateEmailCopy - An async function that takes input describing the target audience and campaign goals and returns generated email copy and subject lines.
 * GenerateEmailCopyInput - The input type for the generateEmailCopy function.
 * GenerateEmailCopyOutput - The output type for the generateEmailCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEmailCopyInputSchema = z.object({
  targetAudience: z
    .string()
    .describe('Description of the target audience for the email.'),
  campaignGoals: z.string().describe('The goals of the email campaign.'),
  previousEmail: z
    .string()
    .optional()
    .describe('The content of the previous email sent to the recipient, if any.'),
});

export type GenerateEmailCopyInput = z.infer<typeof GenerateEmailCopyInputSchema>;

const GenerateEmailCopyOutputSchema = z.object({
  subjectLine: z.string().describe('The generated subject line for the email.'),
  emailBody: z.string().describe('The generated body of the email.'),
});

export type GenerateEmailCopyOutput = z.infer<typeof GenerateEmailCopyOutputSchema>;

export async function generateEmailCopy(
  input: GenerateEmailCopyInput
): Promise<GenerateEmailCopyOutput> {
  return generateEmailCopyFlow(input);
}

const generateEmailCopyPrompt = ai.definePrompt({
  name: 'generateEmailCopyPrompt',
  input: {schema: GenerateEmailCopyInputSchema},
  output: {schema: GenerateEmailCopyOutputSchema},
  prompt: `You are an AI email copywriter. You will generate a subject line and email body based on the target audience and campaign goals.

Target Audience: {{{targetAudience}}}
Campaign Goals: {{{campaignGoals}}}

{{#if previousEmail}}
Previous Email: {{{previousEmail}}}
Consider the previous email when generating the new subject line and email body.
{{/if}}

Subject Line:
Email Body:`, // Ensure that the output is in the correct format
});

const generateEmailCopyFlow = ai.defineFlow(
  {
    name: 'generateEmailCopyFlow',
    inputSchema: GenerateEmailCopyInputSchema,
    outputSchema: GenerateEmailCopyOutputSchema,
  },
  async input => {
    const {output} = await generateEmailCopyPrompt(input);
    return output!;
  }
);
