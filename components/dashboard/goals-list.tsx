'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { useI18n } from '@/lib/i18n';
import { Target, Plus, CheckCircle2, Circle, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface Goal {
  id: string;
  title: string;
  description?: string;
  timeline?: string;
  status: string;
  progress: number;
}

export function GoalsList() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [timeline, setTimeline] = useState('');
  const { user } = useAuth();
  const { t } = useI18n();

  useEffect(() => {
    if (!user) return;
    loadGoals();
  }, [user]);

  const loadGoals = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading goals:', error);
      setGoals([]);
    } else {
      setGoals(data || []);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error('Title is required');
      return;
    }

    if (editingGoal) {
      const { error } = await supabase
        .from('goals')
        .update({
          title,
          description,
          timeline,
          updated_at: new Date().toISOString(),
        })
        .eq('id', editingGoal.id);
      if (error) {
        toast.error('Failed to update goal');
      } else {
        toast.success('Goal updated');
        loadGoals();
      }
    } else {
      const { error } = await supabase.from('goals').insert({
        user_id: user!.id,
        title,
        description,
        timeline,
        status: 'pending',
        progress: 0,
      });
      if (error) {
        toast.error('Failed to create goal');
      } else {
        toast.success('Goal created');
        loadGoals();
      }
    }

    setOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setTimeline('');
    setEditingGoal(null);
  };

  const deleteGoal = async (goalId: string) => {
    const { error } = await supabase.from('goals').delete().eq('id', goalId);
    if (error) {
      toast.error('Failed to delete goal');
    } else {
      toast.success('Goal deleted');
      loadGoals();
    }
  };

  const updateProgress = async (goalId: string, progress: number) => {
    const status = progress === 100 ? 'completed' : progress > 0 ? 'in_progress' : 'pending';
    const { error } = await supabase
      .from('goals')
      .update({ progress, status, updated_at: new Date().toISOString() })
      .eq('id', goalId);

    if (error) {
      toast.error('Failed to update progress');
    } else {
      loadGoals();
    }
  };

  const openEdit = (goal: Goal) => {
    setEditingGoal(goal);
    setTitle(goal.title);
    setDescription(goal.description || '');
    setTimeline(goal.timeline || '');
    setOpen(true);
  };

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
              <Target className="w-5 h-5 text-green-400" />
            </div>
            <CardTitle className="text-lg text-white">{t.dashboard.activeGoals}</CardTitle>
          </div>
          <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) resetForm(); }}>
            <DialogTrigger asChild>
              <Button size="sm" className="btn-primary gap-2">
                <Plus className="w-4 h-4" />
                {t.dashboard.addGoal}
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card">
              <DialogHeader>
                <DialogTitle className="text-white">
                  {editingGoal ? 'Edit Goal' : t.dashboard.addGoal}
                </DialogTitle>
                <DialogDescription className="text-white/60">
                  Set a new goal to track your progress
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/80">Title</Label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                    placeholder="Learn a new skill"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/80">Description</Label>
                  <Input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                    placeholder="Details about this goal"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/80">Timeline</Label>
                  <Select value={timeline} onValueChange={setTimeline}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue placeholder="Select timeline" />
                    </SelectTrigger>
                    <SelectContent className="glass-card">
                      <SelectItem value="1_month">1 Month</SelectItem>
                      <SelectItem value="3_months">3 Months</SelectItem>
                      <SelectItem value="6_months">6 Months</SelectItem>
                      <SelectItem value="1_year">1 Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => { setOpen(false); resetForm(); }} className="btn-secondary">
                  {t.common.cancel}
                </Button>
                <Button onClick={handleSave} className="btn-primary">
                  {t.common.save}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.length === 0 ? (
          <div className="text-center py-8 text-white/40">
            <Target className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No goals yet. Add your first goal!</p>
          </div>
        ) : (
          goals.map((goal) => (
            <div key={goal.id} className="p-4 rounded-lg bg-white/5 group">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {goal.status === 'completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-white/30" />
                  )}
                  <h4 className={`font-medium ${goal.status === 'completed' ? 'text-green-400' : 'text-white'}`}>
                    {goal.title}
                  </h4>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(goal)} className="text-white/60 hover:text-white">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => deleteGoal(goal.id)} className="text-red-400/60 hover:text-red-400">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              {goal.description && <p className="text-white/50 text-sm ml-7 mb-2">{goal.description}</p>}
              {goal.timeline && (
                <span className="inline-block ml-7 mb-2 text-xs px-2 py-1 rounded-full bg-white/10 text-white/60">
                  {goal.timeline.replace('_', ' ')}
                </span>
              )}
              <div className="ml-7">
                <Progress value={goal.progress} className="h-2 bg-white/10" />
                <div className="flex justify-between mt-1 text-xs text-white/40">
                  <span>{goal.progress}%</span>
                  <select
                    value={goal.progress}
                    onChange={(e) => updateProgress(goal.id, parseInt(e.target.value))}
                    className="bg-transparent border-0 text-white/60 cursor-pointer focus:outline-none"
                  >
                    {[0, 25, 50, 75, 100].map((v) => (
                      <option key={v} value={v} className="bg-gray-800">{v}%</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
