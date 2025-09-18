'use server';

import {
  generateEmailCopy,
  GenerateEmailCopyInput,
  GenerateEmailCopyOutput,
} from '@/ai/flows/ai-generate-email-copy';
import {
  automateMultiChannelOutreach,
  AutomateMultiChannelOutreachInput,
  AutomateMultiChannelOutreachOutput,
} from '@/ai/flows/automate-multi-channel-outreach';

export async function generateEmailCopyAction(
  input: GenerateEmailCopyInput
): Promise<GenerateEmailCopyOutput> {
  try {
    const output = await generateEmailCopy(input);
    return output;
  } catch (error) {
    console.error('Error in generateEmailCopyAction:', error);
    throw new Error('Failed to generate email copy.');
  }
}

export async function automateMultiChannelOutreachAction(
  input: AutomateMultiChannelOutreachInput
): Promise<AutomateMultiChannelOutreachOutput> {
  try {
    const output = await automateMultiChannelOutreach(input);
    return output;
  } catch (error) {
    console.error('Error in automateMultiChannelOutreachAction:', error);
    throw new Error('Failed to generate outreach strategy.');
  }
}
