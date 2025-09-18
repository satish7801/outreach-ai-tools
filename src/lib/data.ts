import type { Campaign, Contact, InboxMessage, ConnectedAccount } from './types';

export const kpiData = [
  {
    title: 'Open Rate',
    value: '45.2%',
    change: '+5.2% from last month',
    description: 'vs. last month',
    icon: 'opens',
  },
  {
    title: 'Click-through Rate',
    value: '12.8%',
    change: '+1.1% from last month',
    description: 'vs. last month',
    icon: 'clicks',
  },
  {
    title: 'Reply Rate',
    value: '8.3%',
    change: '-0.5% from last month',
    description: 'vs. last month',
    icon: 'replies',
  },
  {
    title: 'Active Campaigns',
    value: '12',
    change: '+2 from last month',
    description: 'running now',
    icon: 'campaigns',
  },
];

export const performanceChartData = [
  { month: 'Jan', sent: 1860, opens: 800 },
  { month: 'Feb', sent: 3050, opens: 1398 },
  { month: 'Mar', sent: 2370, opens: 980 },
  { month: 'Apr', sent: 2780, opens: 1200 },
  { month: 'May', sent: 1890, opens: 890 },
  { month: 'Jun', sent: 2390, opens: 1100 },
];

export const campaignsData: Campaign[] = [
  { id: 'CM001', name: 'Q3 SaaS Outreach', sequenceCount: 5, status: 'active', sent: 1250, opens: '52.1%', clicks: '15.3%', replies: '9.8%', prospectList: 'Q3 SaaS', emails: [], scheduleDate: new Date().toISOString() },
  { id: 'CM002', name: 'New Feature Launch', sequenceCount: 3, status: 'active', sent: 850, opens: '61.3%', clicks: '22.1%', replies: '12.5%', prospectList: 'Engaged', emails: [], scheduleDate: new Date().toISOString() },
  { id: 'CM003', name: 'Lead Nurturing - Inbound', sequenceCount: 7, status: 'paused', sent: 2500, opens: '33.8%', clicks: '8.2%', replies: '4.1%', prospectList: 'Prospects', emails: [] },
  { id: 'CM004', name: 'Re-engagement Campaign', sequenceCount: 4, status: 'draft', sent: 0, opens: '0%', clicks: '0%', replies: '0%', prospectList: '', emails: [] },
  { id: 'CM005', name: 'Agency Partner Program', sequenceCount: 6, status: 'active', sent: 500, opens: '48.9%', clicks: '11.5%', replies: '7.2%', prospectList: 'Partners', emails: [] },
];

export const contactsData: Contact[] = [
  { id: 'CT001', name: 'Alice Johnson', email: 'alice.j@examplecorp.com', company: 'ExampleCorp', lists: ['Q3 SaaS', 'Prospects'], status: 'subscribed', avatarUrl: 'https://picsum.photos/seed/1/40/40', imageHint: 'woman smiling' },
  { id: 'CT002', name: 'Bob Williams', email: 'bob.w@innovateinc.com', company: 'Innovate Inc.', lists: ['New Feature', 'Engaged'], status: 'subscribed', avatarUrl: 'https://picsum.photos/seed/2/40/40', imageHint: 'man portrait' },
  { id: 'CT003', name: 'Charlie Brown', email: 'charlie@techsolutions.io', company: 'Tech Solutions', lists: ['Prospects'], status: 'unsubscribed', avatarUrl: 'https://picsum.photos/seed/3/40/40', imageHint: 'person thinking' },
  { id: 'CT004', name: 'Diana Miller', email: 'diana.m@marketgurus.co', company: 'Market Gurus', lists: ['Partners'], status: 'bounced', avatarUrl: 'https://picsum.photos/seed/4/40/40', imageHint: 'woman glasses' },
  { id: 'CT005', name: 'Ethan Davis', email: 'ethan.d@webdevpros.com', company: 'WebDev Pros', lists: ['Q3 SaaS'], status: 'subscribed', avatarUrl: 'https://picsum.photos/seed/5/40/40', imageHint: 'man beard' },
];

export const inboxData: InboxMessage[] = [
  { id: 'IM001', sender: 'Sarah Lee', email: 'sarah.lee@example.com', subject: 'Re: Following up on our chat', snippet: 'Thanks for reaching out! This looks interesting. Could we schedule a call for next week?', body: 'Hi team,\n\nThanks for reaching out! This looks interesting. Could we schedule a call for next week to discuss in more detail? I am available on Tuesday or Wednesday afternoon.\n\nBest,\nSarah', timestamp: '2h ago', read: false, avatarUrl: 'https://picsum.photos/seed/101/40/40', imageHint: 'woman professional' },
  { id: 'IM002', sender: 'Mike Chen', email: 'mike.chen@startup.com', subject: 'Great question about our platform', snippet: "That's a great question. The integration with Salesforce is seamless and takes just a few clicks...", body: 'Hi,\n\nThat\'s a great question. The integration with Salesforce is seamless and takes just a few clicks to set up. You can find more information in our documentation here: [link].\n\nLet me know if you have any other questions!\n\nRegards,\nMike', timestamp: '5h ago', read: false, avatarUrl: 'https://picsum.photos/seed/102/40/40', imageHint: 'man smiling' },
  { id: 'IM003', sender: 'Laura Automated-Reply', email: 'laura.d@bigcorp.com', subject: 'Out of Office until Monday', snippet: 'I am currently out of the office with limited access to email. I will respond to your message upon my return.', body: 'I am currently out of the office with limited access to email. I will respond to your message upon my return on Monday.\n\nFor urgent matters, please contact my colleague at assistant@bigcorp.com.\n\nThank you.', timestamp: '1d ago', read: true, avatarUrl: 'https://picsum.photos/seed/103/40/40', imageHint: 'woman nature' },
  { id: 'IM004', sender: 'James Wilson', email: 'james.w@techie.com', subject: 'Not interested at this time', snippet: 'Thank you for the email, but we are not looking for a new solution right now.', body: 'Thank you for the email, but we are not looking for a new solution right now. Please remove me from your mailing list.\n\nThanks,\nJames', timestamp: '2d ago', read: true, avatarUrl: 'https://picsum.photos/seed/104/40/40', imageHint: 'man casual' },
];

export const accountsData: ConnectedAccount[] = [
    { id: 'AC001', email: 'sales@mycompany.com', provider: 'Google', status: 'connected', warmup: { status: 'active', progress: 75, emailsSentToday: 38, dailyLimit: 50 } },
    { id: 'AC002', email: 'john.doe@mycompany.com', provider: 'Microsoft', status: 'connected', warmup: { status: 'active', progress: 40, emailsSentToday: 20, dailyLimit: 50 } },
    { id: 'AC003', email: 'outreach@mycompany.com', provider: 'Google', status: 'connected', warmup: { status: 'complete', progress: 100, emailsSentToday: 150, dailyLimit: 150 } },
    { id: 'AC004', email: 'contact@mycompany.com', provider: 'Microsoft', status: 'error', warmup: { status: 'paused', progress: 15, emailsSentToday: 0, dailyLimit: 50 } },
]
