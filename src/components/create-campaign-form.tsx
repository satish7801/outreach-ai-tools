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

const formSchema = z.object({
  name: z.string().min(5, { message: 'Campaign name must be at least 5 characters.' }),
  sequenceCount: z.coerce.number().min(1, { message: 'Sequence must have at least 1 step.' }),
});

interface CreateCampaignFormProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onCreateCampaign: (campaign: Omit<Campaign, 'id' | 'sent' | 'opens' | 'clicks' | 'replies'>) => void;
}

export function CreateCampaignForm({ isOpen, onOpenChange, onCreateCampaign }: CreateCampaignFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      sequenceCount: 3,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onCreateCampaign({
      ...values,
      status: 'draft',
      prospectList: '',
      emails: [],
    });
    form.reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Campaign</DialogTitle>
          <DialogDescription>
            Set up the details for your new outreach campaign.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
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
              name="sequenceCount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Steps</FormLabel>
                   <Select onValueChange={(value) => field.onChange(parseInt(value))} defaultValue={String(field.value)}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select number of email steps" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {[...Array(10).keys()].map(i => (
                        <SelectItem key={i + 1} value={String(i + 1)}>{i + 1} steps</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Create Campaign</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
