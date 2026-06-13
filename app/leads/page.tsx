'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import StatCard from '@/components/StatCard';

interface Lead {
  id: string;
  title: string;
  author: string;
  subreddit: string;
  score: number;
  created_at: string;
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState({ today: 0, highIntent: 0, lastHour: 0, topSubreddit: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      setLeads(data || []);

      // Calculate stats
      const now = new Date();
      const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      const todayLeads = (data || []).filter(l => new Date(l.created_at) >= today).length;
      const highIntentLeads = (data || []).filter(l => l.score >= 7).length;
      const lastHourLeads = (data || []).filter(l => new Date(l.created_at) >= oneHourAgo).length;

      const subredditCounts: Record<string, number> = {};
      (data || []).forEach(lead => {
        subredditCounts[lead.subreddit] = (subredditCounts[lead.subreddit] || 0) + 1;
      });

      const topSubreddit = Object.entries(subredditCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

      setStats({
        today: todayLeads,
        highIntent: highIntentLeads,
        lastHour: lastHourLeads,
        topSubreddit,
      });
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  }

  const formatTime = (date: string) => {
    const now = new Date();
    const past = new Date(date);
    const diffMs = now.getTime() - past.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex gap-2 mb-4">
        <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium">For Agency Owners</button>
        <button className="px-4 py-2 bg-white border border-border text-text-primary rounded-lg text-sm font-medium">For Content Creators</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Today's Leads" value={stats.today.toString()} trend="+8 this hour" />
        <StatCard label="High Intent (7+)" value={stats.highIntent.toString()} trend="+12% this week" />
        <StatCard label="Last Hour" value={stats.lastHour.toString()} trend="Real-time" />
        <StatCard label="Top Subreddit" value={stats.topSubreddit} trend={`${leads.filter(l => l.subreddit === stats.topSubreddit).length} leads`} />
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="text-center py-8 text-text-tertiary">Loading leads...</div>
        ) : leads.length === 0 ? (
          <div className="text-center py-8 text-text-tertiary">No leads yet. Start the Python scraper to populate data.</div>
        ) : (
          leads.map((lead) => (
            <div key={lead.id} className="bg-white border border-border rounded-lg p-4 hover:border-border-hover transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold text-white px-2.5 py-1 rounded ${lead.score >= 8 ? 'bg-green-600' : lead.score >= 6 ? 'bg-yellow-600' : 'bg-gray-600'}`}>
                    {lead.score}
                  </span>
                  <span className="text-sm font-mono text-primary">{lead.subreddit}</span>
                </div>
                <span className="text-xs text-text-tertiary">{formatTime(lead.created_at)}</span>
              </div>
              <p className="text-sm text-text-primary font-medium mb-2">{lead.title}</p>
              <p className="text-xs text-text-secondary mb-3">u/{lead.author}</p>
              <button className="text-xs bg-primary text-white px-3 py-1.5 rounded font-medium hover:bg-primary-hover transition-colors">
                Reply Now
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
