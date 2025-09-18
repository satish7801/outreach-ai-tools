'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Wand2, Loader2, Bot, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { automateMultiChannelOutreachAction } from '@/app/tools/actions';
import type { AutomateMultiChannelOutreachOutput } from '@/ai/flows/automate-multi-channel-outreach';

const formSchema = z.object({
  prospectProfile: z.string().min(10, 'Please provide more detail about the prospect.'),
  campaignGoals: z.string().min(10, 'Please describe your campaign goals in more detail.'),
});

export function MultiChannelOrchestrator() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<AutomateMultiChannelOutreachOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prospectProfile: '',
      campaignGoals: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      try {
        const res = await automateMultiChannelOutreachAction(values);
        setResult(res);
        toast({
          title: 'Strategy Generated!',
          description: 'Your new outreach strategy is ready.',
        });
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description:
            error instanceof Error ? error.message : 'There was a problem with your request.',
        });
      }
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Multi-channel Orchestrator</CardTitle>
          <CardDescription>
            Let AI devise the optimal outreach strategy across email and LinkedIn.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="prospectProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prospect Profile</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., John Doe, a software architect at a Fortune 500 company. Active on LinkedIn, recently posted about cloud-native technologies."
                        {...field}
                        rows={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="campaignGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Campaign Goals</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Get a warm intro to their Head of Engineering to discuss our new DevOps platform."
                        {...field}
                        rows={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generate Strategy
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>AI-Generated Strategy</CardTitle>
          <CardDescription>The AI's recommendation for your outreach.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-center">
          {isPending && (
            <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p>Orchestrating your strategy...</p>
            </div>
          )}
          {!isPending && result && (
            <div className="space-y-6 text-sm">
                <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2"><Bot className="h-5 w-5 text-primary"/> AI Strategy</h3>
                    <p className="text-muted-foreground bg-secondary p-3 rounded-md">{result.strategy}</p>
                </div>
                <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2"><Mail className="h-5 w-5 text-primary"/> Suggested Email</h3>
                    <p className="text-muted-foreground bg-secondary p-3 rounded-md whitespace-pre-wrap">{result.emailContent}</p>
                </div>
                 <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2"><Linkedin className="h-5 w-5 text-primary"/> Suggested LinkedIn Message</h3>
                    <p className="text-muted-foreground bg-secondary p-3 rounded-md whitespace-pre-wrap">{result.linkedInMessage}</p>
                </div>
            </div>
          )}
          {!isPending && !result && (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 rounded-lg border-2 border-dashed">
              <Wand2 className="h-10 w-10 mb-2" />
              <p>Your generated strategy will appear here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
