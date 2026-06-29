'use client';

import { Card, CardContent } from '@/components/ui/card';
import { useI18n } from '@/lib/i18n';
import { TrendingUp, Target, Award } from 'lucide-react';

interface StatsCardsProps {
  roadmapCount: number;
  goalsCompleted: number;
  tasksCompleted: number;
}

export function StatsCards({ roadmapCount, goalsCompleted, tasksCompleted }: StatsCardsProps) {
  const { t } = useI18n();

  const stats = [
    {
      label: t.dashboard.roadmap,
      value: roadmapCount,
      icon: Target,
      iconColor: 'text-cyan-400',
      bg: 'bg-blue-500/20',
    },
    {
      label: t.dashboard.goals,
      value: goalsCompleted,
      total: 'completed',
      icon: Award,
      iconColor: 'text-green-400',
      bg: 'bg-green-500/20',
    },
    {
      label: t.dashboard.completed,
      value: tasksCompleted,
      total: 'tasks',
      icon: TrendingUp,
      iconColor: 'text-purple-400',
      bg: 'bg-purple-500/20',
    },
    {
      label: 'Streak',
      value: 7,
      total: 'days',
      icon: TrendingUp,
      iconColor: 'text-orange-400',
      bg: 'bg-orange-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label} className="glass-card card-hover">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  {stat.total && (
                    <div className="text-xs text-white/40">{stat.total}</div>
                  )}
                </div>
              </div>
              <p className="text-sm text-white/60">{stat.label}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
