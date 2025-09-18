'use server';
/**
 * @fileOverview Automates outreach sequences across email and LinkedIn, using AI to suggest the best contact strategy.
 *
 * - automateMultiChannelOutreach - A function that automates outreach across multiple channels.
 * - AutomateMultiChannelOutreachInput - The input type for the automateMultiChannelOutreach function.
 * - AutomateMultiChannelOutreachOutput - The return type for the automateMultiChannelOutreach function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomateMultiChannelOutreachInputSchema = z.object({
  prospectProfile: z
    .string()
    .describe('The profile of the prospect, including their background and interests.'),
  campaignGoals: z.string().describe('The goals of the outreach campaign.'),
  emailDraft: z.string().optional().describe('Optional draft of the email.'),
  linkedInMessageDraft: z
    .string()
    .optional()
    .describe('Optional draft of the LinkedIn message.'),
  channelPreference: z
    .enum(['email', 'linkedIn', 'both'])
    .default('both')
    .describe('Preferred channel to start the outreach.'),
});

export type AutomateMultiChannelOutreachInput = z.infer<
  typeof AutomateMultiChannelOutreachInputSchema
>;

const AutomateMultiChannelOutreachOutputSchema = z.object({
  strategy: z
    .string()
    .describe(
      'The AI-suggested outreach strategy, including channel selection and content suggestions.'
    ),
  emailContent: z.string().describe('The finalized email content.'),
  linkedInMessage: z.string().describe('The finalized LinkedIn message.'),
});

export type AutomateMultiChannelOutreachOutput = z.infer<
  typeof AutomateMultiChannelOutreachOutputSchema
>;

export async function automateMultiChannelOutreach(
  input: AutomateMultiChannelOutreachInput
): Promise<AutomateMultiChannelOutreachOutput> {
  return automateMultiChannelOutreachFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automateMultiChannelOutreachPrompt',
  input: {schema: AutomateMultiChannelOutreachInputSchema},
  output: {schema: AutomateMultiChannelOutreachOutputSchema},
  prompt: `You are an AI assistant designed to create an outreach strategy.

  Given the prospect profile: {{{prospectProfile}}}
  And the campaign goals: {{{campaignGoals}}}

  Suggest the best outreach strategy, choose channels (email, LinkedIn, or both) and explain your reasoning.

  Here are the drafts:
  Email draft: {{{emailDraft}}}
  LinkedIn message draft: {{{linkedInMessageDraft}}}

  Output the outreach strategy, finalized email content, and finalized LinkedIn message.

  Preferred channel to start the outreach: {{{channelPreference}}}
  If drafts were supplied, critique them and provide improved drafts in the output.
  Be concise and professional.
  `,
});

const automateMultiChannelOutreachFlow = ai.defineFlow(
  {
    name: 'automateMultiChannelOutreachFlow',
    inputSchema: AutomateMultiChannelOutreachInputSchema,
    outputSchema: AutomateMultiChannelOutreachOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
