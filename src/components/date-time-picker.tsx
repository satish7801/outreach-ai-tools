'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface DateTimePickerProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
}

export function DateTimePicker({ date, setDate }: DateTimePickerProps) {
  const [open, setOpen] = React.useState(false);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    if (!selectedDate) {
        setDate(undefined);
        return;
    };
    
    const newDate = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate(),
        date?.getHours() ?? 0,
        date?.getMinutes() ?? 0
    );
    setDate(newDate);
    setOpen(false);
  };
  
  const handleTimeChange = (value: string, unit: 'hours' | 'minutes') => {
    if (!date) return;
    const newDate = new Date(date);
    if (unit === 'hours') {
        newDate.setHours(parseInt(value));
    } else {
        newDate.setMinutes(parseInt(value));
    }
    setDate(newDate);
  }

  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
  const minutes = Array.from({ length: 12 }, (_, i) => (i*5).toString().padStart(2, '0'));


  return (
    <div className="flex items-center gap-2">
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={'outline'}
          className={cn(
            'w-[280px] justify-start text-left font-normal',
            !date && 'text-muted-foreground'
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {date ? format(date, 'PPP') : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateSelect}
          initialFocus
        />
      </PopoverContent>
    </Popover>
     {date && (
        <div className="flex items-center gap-2">
            <Select onValueChange={(value) => handleTimeChange(value, 'hours')} defaultValue={date.getHours().toString().padStart(2, '0')}>
                <SelectTrigger className="w-[80px]">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {hours.map(hour => <SelectItem key={hour} value={hour}>{hour}</SelectItem>)}
                </SelectContent>
            </Select>
            <span>:</span>
            <Select onValueChange={(value) => handleTimeChange(value, 'minutes')} defaultValue={Math.floor(date.getMinutes() / 5) * 5 .toString().padStart(2, '0')}>
                <SelectTrigger className="w-[80px]">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {minutes.map(minute => <SelectItem key={minute} value={minute}>{minute}</SelectItem>)}
                </SelectContent>
            </Select>
        </div>
     )}
    </div>
  );
}
