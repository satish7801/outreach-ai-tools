export type Campaign = {
  id: string;
  name: string;
  sequenceCount: number;
  status: 'active' | 'paused' | 'draft';
  sent: number;
  opens: string;
  clicks: string;
  replies: string;
  prospectList: string;
  emails: {
    subject: string;
    body: string;
  }[];
  scheduleDate?: string;
};

export type Contact = {
  id: string;
  name: string;
  email: string;
  company: string;
  lists: string[];
  status: 'subscribed' | 'unsubscribed' | 'bounced';
  avatarUrl: string;
  imageHint: string;
};

export type InboxMessage = {
  id: string;
  sender: string;
  email: string;
  subject: string;
  snippet: string;
  body: string;
  timestamp: string;
  read: boolean;
  avatarUrl: string;
  imageHint: string;
};

export type ConnectedAccount = {
  id: string;
  email: string;
  provider: 'Google' | 'Microsoft';
  status: 'connected' | 'error';
  warmup: {
    status: 'active' | 'paused' | 'complete';
    progress: number;
    emailsSentToday: number;
    dailyLimit: number;
  };
};
