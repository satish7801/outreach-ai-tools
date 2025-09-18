'use client';

import { useTransition, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Wand2, Loader2, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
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
import { generateEmailCopyAction } from '@/app/tools/actions';
import type { GenerateEmailCopyOutput } from '@/ai/flows/ai-generate-email-copy';

const formSchema = z.object({
  targetAudience: z.string().min(10, 'Please describe your audience in more detail.'),
  campaignGoals: z.string().min(10, 'Please describe your campaign goals in more detail.'),
});

export function EmailCopyGenerator() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] =  useState<GenerateEmailCopyOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      targetAudience: '',
      campaignGoals: '',
    },
  });

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
      description: `${fieldName} has been copied.`,
    });
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      try {
        const res = await generateEmailCopyAction(values);
        setResult(res);
        toast({
          title: 'Success!',
          description: 'Your new email copy has been generated.',
        });
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: error instanceof Error ? error.message : 'There was a problem with your request.',
        });
      }
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>AI Email Copywriter</CardTitle>
          <CardDescription>
            Describe your audience and goals, and let AI write the perfect cold email.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="targetAudience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Audience</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., VPs of Marketing at B2B SaaS companies with 50-200 employees." {...field} rows={4}/>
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
                      <Textarea placeholder="e.g., Book a 15-minute demo call to showcase our new analytics feature." {...field} rows={4}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Copy
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Generated Copy</CardTitle>
          <CardDescription>
            Here's what the AI came up with. Copy and use it in your campaigns.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-center">
            {isPending && (
                 <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
                    <Loader2 className="h-8 w-8 animate-spin" />
                    <p>Generating your email...</p>
                 </div>
            )}
            {!isPending && result && (
                 <div className="space-y-4">
                    <div>
                        <FormLabel>Subject Line</FormLabel>
                        <div className="relative">
                            <Input readOnly value={result.subjectLine} className="pr-10" />
                            <Button variant="ghost" size="icon" className="absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8" onClick={() => copyToClipboard(result.subjectLine, 'Subject line')}>
                                <Copy className="h-4 w-4"/>
                            </Button>
                        </div>
                    </div>
                     <div>
                        <FormLabel>Email Body</FormLabel>
                        <div className="relative">
                           <Textarea readOnly value={result.emailBody} rows={10} className="pr-10"/>
                             <Button variant="ghost" size="icon" className="absolute top-2 right-1 h-8 w-8" onClick={() => copyToClipboard(result.emailBody, 'Email body')}>
                                <Copy className="h-4 w-4"/>
                            </Button>
                        </div>
                    </div>
                 </div>
            )}
            {!isPending && !result && (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 rounded-lg border-2 border-dashed">
                    <Wand2 className="h-10 w-10 mb-2"/>
                    <p>Your generated copy will appear here.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
