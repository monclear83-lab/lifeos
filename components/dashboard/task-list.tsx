'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { useI18n } from '@/lib/i18n';
import { CheckCircle2, Circle, Calendar, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  due_date?: string;
}

interface TaskListProps {
  type: 'daily' | 'weekly';
  roadmapId?: string;
}

export function TaskList({ type, roadmapId }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { t } = useI18n();

  useEffect(() => {
    if (!user) return;

    loadTasks();
  }, [user, type, roadmapId]);

  const loadTasks = async () => {
    setLoading(true);
    const today = new Date().toISOString().split('T')[0];

    const tableName = type === 'daily' ? 'daily_tasks' : 'weekly_tasks';
    const dateField = type === 'daily' ? 'due_date' : 'week_start';

    const { data, error } = await supabase
      .from(tableName)
      .select('*')
      .eq('user_id', user!.id)
      .order(dateField, { ascending: true });

    if (error) {
      console.error('Error loading tasks:', error);
      setTasks(getDefaultTasks());
    } else if (data && data.length > 0) {
      setTasks(data);
    } else {
      setTasks(getDefaultTasks());
    }
    setLoading(false);
  };

  const getDefaultTasks = (): Task[] => {
    if (type === 'daily') {
      return [
        { id: '1', title: 'Review your goals', completed: false },
        { id: '2', title: 'Complete 1 hour of focused work', completed: false },
        { id: '3', title: 'Learn something new (30 min)', completed: false },
        { id: '4', title: 'Exercise or meditation', completed: false },
        { id: '5', title: 'Reflect on progress', completed: false },
      ];
    } else {
      return [
        { id: '1', title: 'Set weekly goals', completed: false },
        { id: '2', title: 'Complete a major milestone', completed: false },
        { id: '3', title: 'Review and adjust roadmap', completed: false },
        { id: '4', title: 'Network or connect with someone', completed: false },
        { id: '5', title: 'Learn a new skill technique', completed: false },
      ];
    }
  };

  const toggleTask = async (taskId: string, completed: boolean) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed } : t))
    );

    const tableName = type === 'daily' ? 'daily_tasks' : 'weekly_tasks';

    const { error } = await supabase
      .from(tableName)
      .update({ completed })
      .eq('id', taskId);

    if (error) {
      toast.error('Failed to update task');
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, completed: !completed } : t))
      );
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-cyan-400" />
            </div>
            <CardTitle className="text-lg text-white">
              {type === 'daily' ? t.dashboard.dailyTasks : t.dashboard.weeklyTasks}
            </CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={loadTasks} className="text-white/60 hover:text-white hover:bg-white/10">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-white/60">
              {completedCount}/{tasks.length} {t.dashboard.completed}
            </span>
            <span className="text-white/60">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-white/10" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {tasks.length === 0 ? (
          <p className="text-white/40 text-center py-4">{t.dashboard.noTasks}</p>
        ) : (
          tasks.map((task) => (
            <label
              key={task.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors group"
            >
              <Checkbox
                checked={task.completed}
                onCheckedChange={(checked) => toggleTask(task.id, !!checked)}
                className="border-white/30 data-[state=checked]:bg-cyan-500 data-[state=checked]:border-cyan-500"
              />
              <span className={`text-sm flex-1 ${task.completed ? 'text-white/40 line-through' : 'text-white/80'}`}>
                {task.title}
              </span>
              {task.completed ? (
                <CheckCircle2 className="w-5 h-5 text-cyan-400" />
              ) : (
                <Circle className="w-5 h-5 text-white/30 group-hover:text-white/50" />
              )}
            </label>
          ))
        )}
      </CardContent>
    </Card>
  );
}
