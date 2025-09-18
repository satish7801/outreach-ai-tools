"use client";

import { useState } from 'react';
import { inboxData } from '@/lib/data';
import type { InboxMessage } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { CornerDownLeft, Trash2 } from 'lucide-react';

export function InboxView() {
  const [selectedMessage, setSelectedMessage] = useState<InboxMessage | null>(
    inboxData[0] || null
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] lg:grid-cols-[320px_1fr] h-full border rounded-lg overflow-hidden">
      <div className="flex flex-col border-r">
        <div className="p-4">
          <h2 className="text-lg font-semibold">Replies</h2>
        </div>
        <Separator />
        <ScrollArea>
          <div className="flex flex-col">
            {inboxData.map((message) => (
              <button
                key={message.id}
                onClick={() => setSelectedMessage(message)}
                className={cn(
                  'flex flex-col items-start gap-2 p-4 text-left text-sm transition-colors hover:bg-accent',
                  selectedMessage?.id === message.id && 'bg-accent'
                )}
              >
                <div className="flex w-full items-center">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={message.avatarUrl} alt={message.sender} data-ai-hint={message.imageHint}/>
                      <AvatarFallback>
                        {message.sender.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="font-semibold">{message.sender}</div>
                  </div>
                  <div
                    className={cn(
                      'ml-auto text-xs',
                      selectedMessage?.id === message.id
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                    )}
                  >
                    {message.timestamp}
                  </div>
                </div>
                <div className="line-clamp-1 text-xs font-medium">{message.subject}</div>
                <div className="line-clamp-2 text-xs text-muted-foreground">
                  {message.snippet}
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="flex flex-col">
        {selectedMessage ? (
          <>
            <div className="flex items-center p-4">
              <div className="flex items-center gap-3">
                 <Avatar className="h-10 w-10">
                      <AvatarImage src={selectedMessage.avatarUrl} alt={selectedMessage.sender} data-ai-hint={selectedMessage.imageHint}/>
                      <AvatarFallback>
                        {selectedMessage.sender.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                <div>
                  <div className="font-semibold">{selectedMessage.sender}</div>
                  <div className="text-xs text-muted-foreground">
                    {selectedMessage.email}
                  </div>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <CornerDownLeft className="h-4 w-4" />
                  <span className="sr-only">Reply</span>
                </Button>
                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                   <span className="sr-only">Delete</span>
                </Button>
              </div>
            </div>
            <Separator />
            <div className="p-4">
              <h3 className="text-lg font-bold">{selectedMessage.subject}</h3>
            </div>
            <Separator />
            <ScrollArea className="flex-1">
              <div className="whitespace-pre-wrap p-4 text-sm">
                {selectedMessage.body}
              </div>
            </ScrollArea>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-muted-foreground">
            Select a message to read
          </div>
        )}
      </div>
    </div>
  );
}
