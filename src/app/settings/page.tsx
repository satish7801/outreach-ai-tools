'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { accountsData } from '@/lib/data';
import { PlusCircle } from 'lucide-react';

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your connected accounts and deliverability."
         action={{
          label: 'Add Account',
          onClick: () => console.log('Add Account'),
          icon: <PlusCircle className="mr-2 h-4 w-4" />,
        }}
      />
      <Card>
        <CardHeader>
          <CardTitle>Connected Accounts</CardTitle>
          <CardDescription>Manage your sending email accounts and their warm-up status.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {accountsData.map(account => (
            <Card key={account.id} className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <div className="font-semibold">{account.email}</div>
                  <div className="text-sm text-muted-foreground">{account.provider}</div>
                   <Badge variant={account.status === 'connected' ? 'default' : 'destructive'} className="mt-2">
                      {account.status}
                    </Badge>
                </div>
                <div className="md:col-span-2">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Warm-up Status: <span className="font-normal capitalize">{account.warmup.status}</span></span>
                    <span className="text-sm text-muted-foreground">{account.warmup.progress}%</span>
                  </div>
                  <Progress value={account.warmup.progress} className="w-full" />
                  <div className="text-xs text-muted-foreground mt-2">
                    Today's Progress: {account.warmup.emailsSentToday} / {account.warmup.dailyLimit} emails sent
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </CardContent>
      </Card>
    </>
  );
}
