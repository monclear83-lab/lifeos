'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { AuthProvider, useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Loader2, Sparkles, Brain, Target, Zap } from 'lucide-react';

type FormData = {
  age: string;
  country: string;
  educationLevel: string;
  englishLevel: string;
  income: string;
  savings: string;
  dreamCareer: string;
  dreamBusiness: string;
  skills: string;
  studyHours: string;
  biggestGoal: string;
};

const initialFormData: FormData = {
  age: '',
  country: '',
  educationLevel: '',
  englishLevel: '',
  income: '',
  savings: '',
  dreamCareer: '',
  dreamBusiness: '',
  skills: '',
  studyHours: '',
  biggestGoal: '',
};

const countries = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France',
  'Russia', 'Ukraine', 'Kazakhstan', 'Belarus', 'India', 'China', 'Japan',
  'South Korea', 'Brazil', 'Mexico', 'Spain', 'Italy', 'Netherlands', 'Poland',
  'Sweden', 'Norway', 'Denmark', 'Finland', 'Switzerland', 'Austria', 'Belgium',
  'Portugal', 'Czech Republic', 'Other'
];

const educationLevels = [
  { value: 'high_school', en: 'High School', ru: 'Среднее образование' },
  { value: 'bachelor', en: "Bachelor's Degree", ru: 'Бакалавр' },
  { value: 'master', en: "Master's Degree", ru: 'Магистр' },
  { value: 'phd', en: 'PhD', ru: 'Кандидат наук' },
  { value: 'self_taught', en: 'Self-taught', ru: 'Самообучение' },
];

const englishLevels = [
  { value: 'beginner', en: 'Beginner', ru: 'Начальный' },
  { value: 'intermediate', en: 'Intermediate', ru: 'Средний' },
  { value: 'advanced', en: 'Advanced', ru: 'Продвинутый' },
  { value: 'native', en: 'Native', ru: 'Родной' },
];

function QuestionnaireForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [loading, setLoadng] = useState(false);
  const router = useRouter();
  const { user } = useAuth();
  const { t, language } = useI18n();

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    if (!user) {
      router.push('/auth/login');
      return;
    }

    setLoadng(true);

    try {
      const { error } = await supabase.from('questionnaire_responses').insert({
        user_id: user.id,
        age: parseInt(formData.age),
        country: formData.country,
        education_level: formData.educationLevel,
        english_level: formData.englishLevel,
        income: parseInt(formData.income) || 0,
        savings: parseInt(formData.savings) || 0,
        dream_career: formData.dreamCareer,
        dream_business: formData.dreamBusiness,
        skills: formData.skills.split(',').map((s) => s.trim()).filter(Boolean),
        study_hours: parseInt(formData.studyHours) || 0,
        biggest_goal: formData.biggestGoal,
      });

      if (error) throw error;

      toast.success('Responses saved!');
      router.push('/roadmap/generate');
    } catch (error: any) {
      toast.error(error.message || 'Something went wrong');
      setLoadng(false);
    }
  };

  const stepIcons = [Brain, Target, Zap, Sparkles];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px]" />

      <div className="max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">{t.questionnaire.title}</h1>
          <p className="text-white/60">{t.questionnaire.subtitle}</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-white/60">
              {t.questionnaire.step} {step} {t.questionnaire.of} {totalSteps}
            </span>
            <span className="text-sm text-white/60">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-white/10" />
        </div>

        <Card className="glass-card glow">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              {stepIcons.map((Icon, index) => (
                <div
                  key={index}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    index + 1 === step
                      ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                      : index + 1 < step
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-white/5'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${index + 1 <= step ? 'text-white' : 'text-white/40'}`} />
                </div>
              ))}
            </div>
            <CardTitle className="text-xl text-white">
              {step === 1 && t.questionnaire.personalInfo}
              {step === 2 && t.questionnaire.aboutYou}
              {step === 3 && t.questionnaire.yourGoals}
              {step === 4 && t.questionnaire.yourSkills}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white/80">{t.questionnaire.age}</Label>
                    <Input
                      type="number"
                      placeholder={t.questionnaire.agePlaceholder}
                      value={formData.age}
                      onChange={(e) => updateField('age', e.target.value)}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white/80">{t.questionnaire.country}</Label>
                    <Select value={formData.country} onValueChange={(v) => updateField('country', v)}>
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder={t.questionnaire.countryPlaceholder} />
                      </SelectTrigger>
                      <SelectContent className="glass-card">
                        {countries.map((country) => (
                          <SelectItem key={country} value={country} className="text-white hover:bg-white/10">
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white/80">{t.questionnaire.educationLevel}</Label>
                    <Select value={formData.educationLevel} onValueChange={(v) => updateField('educationLevel', v)}>
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder={t.questionnaire.educationLevelPlaceholder} />
                      </SelectTrigger>
                      <SelectContent className="glass-card">
                        {educationLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value} className="text-white hover:bg-white/10">
                            {language === 'en' ? level.en : level.ru}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white/80">{t.questionnaire.englishLevel}</Label>
                    <Select value={formData.englishLevel} onValueChange={(v) => updateField('englishLevel', v)}>
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder={t.questionnaire.englishLevelPlaceholder} />
                      </SelectTrigger>
                      <SelectContent className="glass-card">
                        {englishLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value} className="text-white hover:bg-white/10">
                            {language === 'en' ? level.en : level.ru}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white/80">{t.questionnaire.income}</Label>
                    <Input
                      type="number"
                      placeholder={t.questionnaire.incomePlaceholder}
                      value={formData.income}
                      onChange={(e) => updateField('income', e.target.value)}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white/80">{t.questionnaire.savings}</Label>
                    <Input
                      type="number"
                      placeholder={t.questionnaire.savingsPlaceholder}
                      value={formData.savings}
                      onChange={(e) => updateField('savings', e.target.value)}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-white/80">{t.questionnaire.studyHours}</Label>
                  <Input
                    type="number"
                    placeholder={t.questionnaire.studyHoursPlaceholder}
                    value={formData.studyHours}
                    onChange={(e) => updateField('studyHours', e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-blue-500"
                  />
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="space-y-2">
                  <Label className="text-white/80">{t.questionnaire.dreamCareer}</Label>
                  <Textarea
                    placeholder={t.questionnaire.dreamCareerPlaceholder}
                    value={formData.dreamCareer}
                    onChange={(e) => updateField('dreamCareer', e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-blue-500 min-h-[100px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/80">{t.questionnaire.dreamBusiness}</Label>
                  <Textarea
                    placeholder={t.questionnaire.dreamBusinessPlaceholder}
                    value={formData.dreamBusiness}
                    onChange={(e) => updateField('dreamBusiness', e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-blue-500 min-h-[100px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/80">{t.questionnaire.biggestGoal}</Label>
                  <Textarea
                    placeholder={t.questionnaire.biggestGoalPlaceholder}
                    value={formData.biggestGoal}
                    onChange={(e) => updateField('biggestGoal', e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-blue-500 min-h-[100px]"
                  />
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div className="space-y-2">
                  <Label className="text-white/80">{t.questionnaire.skills}</Label>
                  <Textarea
                    placeholder={t.questionnaire.skillsPlaceholder}
                    value={formData.skills}
                    onChange={(e) => updateField('skills', e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-blue-500 min-h-[120px]"
                  />
                </div>
              </>
            )}

            <div className="flex justify-between pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
                className="btn-secondary"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t.common.back}
              </Button>

              {step < totalSteps ? (
                <Button type="button" onClick={handleNext} className="btn-primary">
                  {t.common.next}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={loading} className="btn-primary">
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t.questionnaire.generating}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      {t.questionnaire.generateRoadmap}
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <I18nProvider>
      <AuthProvider>
        <QuestionnaireForm />
      </AuthProvider>
    </I18nProvider>
  );
}
