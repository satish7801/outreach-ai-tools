import { PageHeader } from '@/components/page-header';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { EmailCopyGenerator } from '@/components/email-copy-generator';
import { MultiChannelOrchestrator } from '@/components/multi-channel-orchestrator';

export default function ToolsPage() {
  return (
    <>
      <PageHeader
        title="AI Tools"
        description="Leverage AI to enhance your outreach efforts."
      />
      <Tabs defaultValue="copy-generator" className="space-y-4">
        <TabsList>
          <TabsTrigger value="copy-generator">AI Email Copywriter</TabsTrigger>
          <TabsTrigger value="orchestrator">Multi-channel Orchestrator</TabsTrigger>
        </TabsList>
        <TabsContent value="copy-generator">
          <EmailCopyGenerator />
        </TabsContent>
        <TabsContent value="orchestrator">
          <MultiChannelOrchestrator />
        </TabsContent>
      </Tabs>
    </>
  );
}
