'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { AuthProvider, useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Loader2, CheckCircle, Sparkles, Target, Briefcase, DollarSign, Heart } from 'lucide-react';

function GenerateRoadmapContent() {
  const [status, setStatus] = useState<'loading' | 'generating' | 'saving' | 'complete' | 'error'>('loading');
  const [roadmap, setRoadmap] = useState<any>(null);
  const [questionnaire, setQuestionnaire] = useState<any>(null);
  const router = useRouter();
  const { user } = useAuth();
  const { t, language } = useI18n();

  useEffect(() => {
    if (!user) return;

    async function loadData() {
      try {
        const { data: questionnaireData, error: qError } = await supabase
          .from('questionnaire_responses')
          .select('*')
          .eq('user_id', user!.id)
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (qError || !questionnaireData) {
          router.push('/onboarding');
          return;
        }

        setQuestionnaire(questionnaireData);
        setStatus('generating');

        const response = await fetch('/api/generate-roadmap', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user!.id,
            questionnaire: questionnaireData,
            language,
          }),
        });

        const data = await response.json();

        if (!response.ok || data.error) {
          throw new Error(data.error || 'Failed to generate roadmap');
        }

        setRoadmap(data.roadmap);
        setStatus('saving');

        const { error: saveError } = await supabase.from('roadmaps').insert({
          user_id: user!.id,
          questionnaire_id: questionnaireData.id,
          year1_plan: data.roadmap.year1_plan,
          year3_plan: data.roadmap.year3_plan,
          year5_plan: data.roadmap.year5_plan,
          daily_plan: data.roadmap.daily_plan,
          weekly_plan: data.roadmap.weekly_plan,
          skills_roadmap: data.roadmap.skills_roadmap,
          career_advice: data.roadmap.career_advice,
          business_ideas: data.roadmap.business_ideas,
          financial_advice: data.roadmap.financial_advice,
          motivation_message: data.roadmap.motivation_message,
        });

        if (saveError) throw saveError;

        toast.success('Roadmap generated!');
        setStatus('complete');
      } catch (error: any) {
        console.error(error);
        setStatus('error');
        toast.error(error.message || 'Something went wrong');
      }
    }

    loadData();
  }, [user, router, language]);

  if (status === 'loading' || status === 'generating') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px]" />

        <Card className="glass-card glow max-w-md text-center">
          <CardContent className="pt-8 pb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {status === 'loading' ? 'Loading...' : t.questionnaire.generating}
            </h2>
            <p className="text-white/60 mb-6">
              Our AI is crafting your personalized roadmap
            </p>
            <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (status === 'saving') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <Card className="glass-card glow max-w-md text-center">
          <CardContent className="pt-8 pb-8">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Roadmap Generated!</h2>
            <p className="text-white/60">Saving to your dashboard...</p>
            <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mx-auto mt-4" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <Card className="glass-card glow max-w-md text-center">
          <CardContent className="pt-8 pb-8">
            <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">😕</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Something went wrong</h2>
            <p className="text-white/60 mb-6">We couldn&apos;t generate your roadmap. Please try again.</p>
            <Button onClick={() => window.location.reload()} className="btn-primary">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-green-500/20 rounded-full blur-[128px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">{t.roadmap.title}</h1>
        </div>

        <div className="grid gap-6">
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl text-white">{t.roadmap.year1Title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-white/80 mb-4">{roadmap?.year1_plan?.description}</p>
              <ul className="space-y-2">
                {roadmap?.year1_plan?.milestones?.map((m: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-white/70">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl text-white">{t.roadmap.year3Title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-white/80 mb-4">{roadmap?.year3_plan?.description}</p>
              <ul className="space-y-2">
                {roadmap?.year3_plan?.milestones?.map((m: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-white/70">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl text-white">{t.roadmap.year5Title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-white/80 mb-4">{roadmap?.year5_plan?.description}</p>
              <ul className="space-y-2">
                {roadmap?.year5_plan?.milestones?.map((m: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-white/70">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-cyan-400" />
                  <CardTitle className="text-lg text-white">{t.roadmap.careerAdvice}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-white/70 text-sm">{roadmap?.career_advice}</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-green-400" />
                  <CardTitle className="text-lg text-white">{t.roadmap.financialAdvice}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-white/70 text-sm">{roadmap?.financial_advice}</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-pink-400" />
                  <CardTitle className="text-lg text-white">{t.roadmap.motivationMessage}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-white/70 text-sm italic">&ldquo;{roadmap?.motivation_message}&rdquo;</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <Button onClick={() => router.push('/dashboard')} className="btn-primary">
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GenerateRoadmapPage() {
  return (
    <I18nProvider>
      <AuthProvider>
        <GenerateRoadmapContent />
      </AuthProvider>
    </I18nProvider>
  );
}
