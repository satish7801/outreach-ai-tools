'use client';
import { PageHeader } from '@/components/page-header';
import { PlusCircle, Upload } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { contactsData } from '@/lib/data';

export default function ContactsPage() {
  return (
    <>
      <PageHeader
        title="Contacts"
        description="Manage your prospect lists and segments."
      />
      <Card>
        <CardHeader className='flex-row items-center justify-between'>
          <CardTitle>All Contacts</CardTitle>
          <div className='flex items-center gap-2'>
            <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> Import CSV</Button>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Contact</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Lists</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contactsData.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={contact.avatarUrl} alt={contact.name} data-ai-hint={contact.imageHint}/>
                        <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{contact.name}</div>
                    </div>
                  </TableCell>
                  <TableCell>{contact.company}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {contact.lists.map((list) => (
                        <Badge key={list} variant="secondary">{list}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={contact.status === 'subscribed' ? 'default' : 'outline'}>
                      {contact.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
