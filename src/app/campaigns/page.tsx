'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { campaignsData } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { Campaign } from '@/lib/types';
import { CreateCampaignForm } from '@/components/create-campaign-form';
import { EditCampaignForm } from '@/components/edit-campaign-form';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(campaignsData);
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);

  const handleCreateCampaign = (newCampaignData: Omit<Campaign, 'id' | 'sent' | 'opens' | 'clicks' | 'replies'>) => {
    const newCampaign: Campaign = {
      id: `CM${(campaigns.length + 1).toString().padStart(3, '0')}`,
      ...newCampaignData,
      status: 'draft',
      sent: 0,
      opens: '0%',
      clicks: '0%',
      replies: '0%',
    };
    setCampaigns(prev => [...prev, newCampaign]);
  };
  
  const handleEditCampaign = (updatedCampaign: Campaign) => {
    setCampaigns(prev => prev.map(c => c.id === updatedCampaign.id ? updatedCampaign : c));
    setEditModalOpen(false);
    setEditingCampaign(null);
  };
  
  const openEditModal = (campaign: Campaign) => {
    setEditingCampaign(campaign);
    setEditModalOpen(true);
  }

  return (
    <>
      <PageHeader
        title="Campaigns"
        description="Create and manage your multi-step email sequences."
        action={{
          label: 'Create Campaign',
          onClick: () => setCreateModalOpen(true),
          icon: <PlusCircle className="mr-2 h-4 w-4" />,
        }}
      />
      <CreateCampaignForm 
        isOpen={isCreateModalOpen}
        onOpenChange={setCreateModalOpen}
        onCreateCampaign={handleCreateCampaign}
      />
      {editingCampaign && (
        <EditCampaignForm
          isOpen={isEditModalOpen}
          onOpenChange={setEditModalOpen}
          campaign={editingCampaign}
          onSave={handleEditCampaign}
        />
      )}
      <Card>
        <CardHeader>
          <CardTitle>Your Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Sent</TableHead>
                <TableHead className="text-right">Open Rate</TableHead>
                <TableHead className="text-right">Click Rate</TableHead>
                <TableHead className="text-right">Reply Rate</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell className="font-medium">{campaign.name}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn({
                        'border-green-600 text-green-600': campaign.status === 'active',
                        'border-yellow-600 text-yellow-600': campaign.status === 'paused',
                        'border-gray-500 text-gray-500': campaign.status === 'draft',
                      })}
                    >
                      {campaign.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{campaign.sent.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{campaign.opens}</TableCell>
                  <TableCell className="text-right">{campaign.clicks}</TableCell>
                  <TableCell className="text-right">{campaign.replies}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => openEditModal(campaign)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
