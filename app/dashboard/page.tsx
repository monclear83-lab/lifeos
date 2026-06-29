'use client';

import { useState, useEffect } from 'react';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { AuthProvider, useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import {
  AICoach,
  TaskList,
  GoalsList,
  StatsCards,
  SavedRoadmaps,
} from '@/components/dashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, FileDown, Target, Briefcase, DollarSign, Heart } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

function DashboardContent() {
  const [roadmap, setRoadmap] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ roadmapCount: 0, goalsCompleted: 0, tasksCompleted: 0 });
  const { user } = useAuth();
  const { t } = useI18n();

  useEffect(() => {
    if (!user) return;
    loadData();
  }, [user]);

  const loadData = async () => {
    try {
      const { data: roadmapData } = await supabase
        .from('roadmaps')
        .select('*')
        .eq('user_id', user!.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (roadmapData) {
        setRoadmap(roadmapData);
      }

      const { data: goalsData } = await supabase
        .from('goals')
        .select('id, status')
        .eq('user_id', user!.id);

      const { data: dailyTasks } = await supabase
        .from('daily_tasks')
        .select('id, completed')
        .eq('user_id', user!.id);

      const { data: roadmapsData } = await supabase
        .from('roadmaps')
        .select('id')
        .eq('user_id', user!.id);

      setStats({
        roadmapCount: roadmapsData?.length || 0,
        goalsCompleted: goalsData?.filter((g) => g.status === 'completed').length || 0,
        tasksCompleted: dailyTasks?.filter((t) => t.completed).length || 0,
      });
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 bg-grid opacity-20" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            {t.dashboard.welcome}, {user?.email?.split('@')[0] || 'User'}!
          </h1>
          <p className="text-white/60">{t.dashboard.welcomeSubtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <StatsCards {...stats} />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {roadmap && (
              <Card className="glass-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <Target className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-lg text-white">{t.dashboard.roadmap}</CardTitle>
                    </div>
                    <div className="flex gap-2">
                      <Link href="/roadmap/generate">
                        <Button variant="outline" size="sm" className="btn-secondary gap-2">
                          <Plus className="w-4 h-4" />
                          {t.dashboard.regenerate}
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" className="btn-secondary gap-2">
                        <FileDown className="w-4 h-4" />
                        {t.dashboard.exportPdf}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-white/5">
                      <h4 className="font-medium text-cyan-400 mb-2">{t.dashboard.yearPlan}</h4>
                      <p className="text-sm text-white/70">{roadmap.year1_plan?.title || 'Foundation'}</p>
                      <ul className="mt-3 space-y-1">
                        {roadmap.year1_plan?.milestones?.slice(0, 3).map((m: string, i: number) => (
                          <li key={i} className="text-xs text-white/50 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-cyan-400" />
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5">
                      <h4 className="font-medium text-green-400 mb-2">{t.dashboard.threeYearPlan}</h4>
                      <p className="text-sm text-white/70">{roadmap.year3_plan?.title || 'Growth'}</p>
                      <ul className="mt-3 space-y-1">
                        {roadmap.year3_plan?.milestones?.slice(0, 3).map((m: string, i: number) => (
                          <li key={i} className="text-xs text-white/50 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-green-400" />
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5">
                      <h4 className="font-medium text-blue-400 mb-2">{t.dashboard.fiveYearPlan}</h4>
                      <p className="text-sm text-white/70">{roadmap.year5_plan?.title || 'Achievement'}</p>
                      <ul className="mt-3 space-y-1">
                        {roadmap.year5_plan?.milestones?.slice(0, 3).map((m: string, i: number) => (
                          <li key={i} className="text-xs text-white/50 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-blue-400" />
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    {roadmap.career_advice && (
                      <div className="p-4 rounded-lg bg-white/5">
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase className="w-4 h-4 text-cyan-400" />
                          <h4 className="font-medium text-white text-sm">{t.dashboard.careerAdvice}</h4>
                        </div>
                        <p className="text-xs text-white/60">{roadmap.career_advice?.slice(0, 150)}...</p>
                      </div>
                    )}
                    {roadmap.financial_advice && (
                      <div className="p-4 rounded-lg bg-white/5">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="w-4 h-4 text-green-400" />
                          <h4 className="font-medium text-white text-sm">{t.dashboard.financialAdvice}</h4>
                        </div>
                        <p className="text-xs text-white/60">{roadmap.financial_advice?.slice(0, 150)}...</p>
                      </div>
                    )}
                  </div>

                  {roadmap.motivation_message && (
                    <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Heart className="w-4 h-4 text-pink-400" />
                        <h4 className="font-medium text-white text-sm">{t.dashboard.motivation}</h4>
                      </div>
                      <p className="text-sm text-white/80 italic">&ldquo;{roadmap.motivation_message}&rdquo;</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {!roadmap && (
              <Card className="glass-card">
                <CardContent className="py-12 text-center">
                  <Target className="w-12 h-12 mx-auto mb-4 text-white/30" />
                  <h3 className="text-xl font-semibold text-white mb-2">No Roadmap Yet</h3>
                  <p className="text-white/60 mb-6">Complete the questionnaire to get your personalized AI roadmap</p>
                  <Link href="/onboarding">
                    <Button className="btn-primary gap-2">
                      <Plus className="w-4 h-4" />
                      Create Your Roadmap
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}

            <GoalsList />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <AICoach roadmap={roadmap} />

            <SavedRoadmaps onSelect={(r) => setRoadmap(r)} />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid lg:grid-cols-2 gap-6"
        >
          <TaskList type="daily" roadmapId={roadmap?.id} />
          <TaskList type="weekly" roadmapId={roadmap?.id} />
        </motion.div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <I18nProvider>
      <AuthProvider>
        <DashboardContent />
      </AuthProvider>
    </I18nProvider>
  );
}
