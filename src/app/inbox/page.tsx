import { PageHeader } from '@/components/page-header';
import { InboxView } from '@/components/inbox-view';

export default function InboxPage() {
  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      <PageHeader
        title="Inbox"
        description="A unified inbox for all your campaign replies."
      />
      <div className="flex-1">
        <InboxView />
      </div>
    </div>
  );
}
