'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import type { Campaign } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useEffect, useMemo } from 'react';
import { contactsData } from '@/lib/data';
import { Textarea } from './ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { DateTimePicker } from './date-time-picker';

const formSchema = z.object({
  name: z.string().min(5, { message: 'Campaign name must be at least 5 characters.' }),
  status: z.enum(['active', 'paused', 'draft']),
  prospectList: z.string().min(1, { message: 'Please select a prospect list.'}),
  emails: z.array(z.object({
    subject: z.string().min(3, { message: 'Subject is required.'}),
    body: z.string().min(10, { message: 'Email body is required.'})
  })),
  scheduleDate: z.date().optional(),
});

interface EditCampaignFormProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  campaign: Campaign;
  onSave: (campaign: Campaign) => void;
}

export function EditCampaignForm({ isOpen, onOpenChange, campaign, onSave }: EditCampaignFormProps) {
    const prospectLists = useMemo(() => {
    const lists = new Set<string>();
    contactsData.forEach(contact => {
      contact.lists.forEach(list => lists.add(list));
    });
    return Array.from(lists);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: campaign.name,
      status: campaign.status,
      prospectList: campaign.prospectList,
      emails: Array.from({ length: campaign.sequenceCount }, (_, i) => campaign.emails?.[i] || ({ subject: '', body: '' })),
      scheduleDate: campaign.scheduleDate ? new Date(campaign.scheduleDate) : undefined,
    },
  });

  useEffect(() => {
    if (campaign) {
      form.reset({
        name: campaign.name,
        status: campaign.status,
        prospectList: campaign.prospectList,
        emails: Array.from({ length: campaign.sequenceCount }, (_, i) => campaign.emails?.[i] || ({ subject: `Follow-up ${i+1}`, body: 'Hi {{firstName}}, ...' })),
        scheduleDate: campaign.scheduleDate ? new Date(campaign.scheduleDate) : undefined,
      });
    }
  }, [campaign, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    onSave({
      ...campaign,
      ...values,
      scheduleDate: values.scheduleDate?.toISOString(),
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Edit Campaign: {campaign.name}</DialogTitle>
          <DialogDescription>
            Manage your campaign details, email sequence, and schedule.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Campaign Name</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Q4 Enterprise Leads" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="prospectList"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Prospect List</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a prospect list" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {prospectLists.map(list => (
                            <SelectItem key={list} value={list}>{list}</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a status" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="paused">Paused</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>

            <div>
                <h3 className="text-lg font-medium mb-2">Email Sequence ({campaign.sequenceCount} Steps)</h3>
                <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
                  {Array.from({ length: campaign.sequenceCount }, (_, i) => (
                    <AccordionItem value={`item-${i}`} key={i}>
                      <AccordionTrigger>Step {i + 1}: Email</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name={`emails.${i}.subject`}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Subject</FormLabel>
                                <FormControl>
                                    <Input placeholder={`Subject for email ${i+1}`} {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name={`emails.${i}.body`}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Body</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Hi {{firstName}}, just following up..." {...field} rows={6}/>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
            </div>
            
            <FormField
              control={form.control}
              name="scheduleDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Schedule Date</FormLabel>
                  <DateTimePicker date={field.value} setDate={field.onChange} />
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
               <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
