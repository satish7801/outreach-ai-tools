import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { kpiData, performanceChartData } from '@/lib/data';
import type { Icon as LucideIcon } from 'lucide-react';
import {
  Activity,
  BarChart2,
  CheckCircle,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { BarChart, CartesianGrid, XAxis, YAxis, Bar } from 'recharts';

const iconMap: { [key: string]: LucideIcon } = {
  opens: BarChart2,
  clicks: CheckCircle,
  replies: Users,
  campaigns: Activity,
};

function KpiCard({
  title,
  value,
  change,
  description,
  icon,
}: {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: string;
}) {
  const Icon = iconMap[icon];
  const isPositive = change.startsWith('+');

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground">
          <span
            className={`flex items-center gap-1 ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {change}
          </span>
          <span className="ml-1">{description}</span>
        </div>
      </CardContent>
    </Card>
  );
}

const chartConfig = {
  sent: {
    label: 'Sent',
    color: 'hsl(var(--primary))',
  },
  opens: {
    label: 'Opens',
    color: 'hsl(var(--accent))',
  },
};

function PerformanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Campaign Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={performanceChartData} margin={{ top: 20 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="sent" fill="var(--color-sent)" radius={4} />
            <Bar dataKey="opens" fill="var(--color-opens)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Here's a summary of your outreach performance."
      />
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {kpiData.map((kpi) => (
            <KpiCard
              key={kpi.title}
              title={kpi.title}
              value={kpi.value}
              change={kpi.change}
              icon={kpi.icon}
              description={kpi.description}
            />
          ))}
        </div>
        <PerformanceChart />
      </div>
    </>
  );
}
