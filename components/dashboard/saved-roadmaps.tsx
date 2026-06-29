'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { useI18n } from '@/lib/i18n';
import { Map, Eye, Trash2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

interface Roadmap {
  id: string;
  created_at: string;
  year1_plan: any;
  year3_plan: any;
  year5_plan: any;
}

interface SavedRoadmapsProps {
  onSelect: (roadmap: Roadmap) => void;
}

export function SavedRoadmaps({ onSelect }: SavedRoadmapsProps) {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { t } = useI18n();

  useEffect(() => {
    if (!user) return;
    loadRoadmaps();
  }, [user]);

  const loadRoadmaps = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('roadmaps')
      .select('*')
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading roadmaps:', error);
    } else {
      setRoadmaps(data || []);
    }
    setLoading(false);
  };

  const deleteRoadmap = async (id: string) => {
    const { error } = await supabase.from('roadmaps').delete().eq('id', id);
    if (error) {
      toast.error('Failed to delete roadmap');
    } else {
      toast.success('Roadmap deleted');
      loadRoadmaps();
    }
  };

  if (loading) return null;

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
            <Map className="w-5 h-5 text-purple-400" />
          </div>
          <CardTitle className="text-lg text-white">{t.dashboard.savedRoadmaps}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {roadmaps.length === 0 ? (
          <div className="text-center py-8 text-white/40">
            <Map className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No saved roadmaps yet</p>
            <Link href="/onboarding">
              <Button variant="outline" size="sm" className="btn-secondary mt-4">
                Create Your First Roadmap
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {roadmaps.map((roadmap) => (
              <div
                key={roadmap.id}
                className="p-4 rounded-lg bg-white/5 group cursor-pointer hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">
                      Roadmap {new Date(roadmap.created_at).toLocaleDateString()}
                    </h4>
                    <p className="text-sm text-white/50">
                      {roadmap.year1_plan?.title || 'Personalized Life Plan'}
                    </p>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onSelect(roadmap)}
                      className="text-white/60 hover:text-white"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteRoadmap(roadmap.id)}
                      className="text-red-400/60 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
