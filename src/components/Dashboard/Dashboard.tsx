import { type LucideIcon, TrendingDown, TrendingUp, Package, PackageX, Calendar, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  gradientFrom: string;
  gradientTo: string;
  iconBg: string;
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  gradientFrom,
  gradientTo,
  iconBg,
}: StatsCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl p-5 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
        `bg-gradient-to-br from-${gradientFrom} to-${gradientTo}`
      )}
      style={{
        background: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))`,
      }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 -ml-6 -mb-6 bg-white/10 rounded-full blur-xl" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={cn('p-3 rounded-xl bg-white/20 backdrop-blur-sm', iconBg)}>
            <Icon className="w-6 h-6" />
          </div>
          {trend && (
            <div className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
              trend === 'up' ? 'bg-green-400/30 text-green-100' :
              trend === 'down' ? 'bg-red-400/30 text-red-100' :
              'bg-white/20 text-white/80'
            )}>
              {trend === 'up' && <TrendingUp className="w-3 h-3" />}
              {trend === 'down' && <TrendingDown className="w-3 h-3" />}
              {subtitle}
            </div>
          )}
        </div>
        
        <h3 className="text-sm font-medium text-white/80 mb-1">{title}</h3>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
      </div>
    </div>
  );
}

interface DashboardProps {
  stats: {
    totalInvestment: string;
    currentValue: string;
    activeCount: number;
    retiredCount: number;
    totalDaysUsed: number;
    depreciationRate: number;
  };
}

export function Dashboard({ stats }: DashboardProps) {
  const cards = [
    {
      title: '总投入',
      value: stats.totalInvestment,
      subtitle: '购买总价',
      icon: DollarSign,
      trend: 'neutral' as const,
      gradientFrom: 'blue-600',
      gradientTo: 'blue-800',
      iconBg: 'bg-blue-400/30',
    },
    {
      title: '当前价值',
      value: stats.currentValue,
      subtitle: `折旧 ${stats.depreciationRate}%`,
      icon: TrendingDown,
      trend: 'down' as const,
      gradientFrom: 'amber-500',
      gradientTo: 'orange-600',
      iconBg: 'bg-amber-400/30',
    },
    {
      title: '在役产品',
      value: stats.activeCount,
      subtitle: '正在使用',
      icon: Package,
      trend: 'up' as const,
      gradientFrom: 'emerald-500',
      gradientTo: 'teal-600',
      iconBg: 'bg-emerald-400/30',
    },
    {
      title: '已退役',
      value: stats.retiredCount,
      subtitle: '停止使用',
      icon: PackageX,
      trend: 'neutral' as const,
      gradientFrom: 'slate-500',
      gradientTo: 'slate-700',
      iconBg: 'bg-slate-400/30',
    },
    {
      title: '累计使用天数',
      value: `${stats.totalDaysUsed} 天`,
      subtitle: '所有产品合计',
      icon: Calendar,
      trend: 'up' as const,
      gradientFrom: 'violet-500',
      gradientTo: 'purple-600',
      iconBg: 'bg-violet-400/30',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
        >
          <StatsCard {...card} />
        </div>
      ))}
    </div>
  );
}
