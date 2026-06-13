'use client';

import StatCard from '@/components/StatCard';

const leads = [
  { id: 1, score: 9, sub: 'r/entrepreneur', author: 'user1', title: 'Need digital marketing agency, 50K/mo budget', time: '2h ago' },
  { id: 2, score: 8, sub: 'r/startups', author: 'user2', title: 'Hiring social media manager for SaaS', time: '4h ago' },
  { id: 3, score: 7, sub: 'r/smallbusiness', author: 'user3', title: 'Content creation for D2C brand', time: '6h ago' },
];

export default function LeadsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex gap-2 mb-4">
        <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium">For Agency Owners</button>
        <button className="px-4 py-2 bg-white border border-border text-text-primary rounded-lg text-sm font-medium">For Content Creators</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Today's Leads" value="18" trend="+8 this hour" />
        <StatCard label="High Intent (7+)" value="42" trend="+12% this week" />
        <StatCard label="Last Hour" value="3" trend="Real-time" />
        <StatCard label="Top Subreddit" value="r/entrepreneur" trend="42 leads" />
      </div>

      <div className="space-y-3">
        {leads.map((lead) => (
          <div key={lead.id} className="bg-white border border-border rounded-lg p-4 hover:border-border-hover transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold text-white px-2.5 py-1 rounded ${lead.score >= 8 ? 'bg-green-600' : lead.score >= 6 ? 'bg-yellow-600' : 'bg-gray-600'}`}>
                  {lead.score}
                </span>
                <span className="text-sm font-mono text-primary">{lead.sub}</span>
              </div>
              <span className="text-xs text-text-tertiary">{lead.time}</span>
            </div>
            <p className="text-sm text-text-primary font-medium mb-2">{lead.title}</p>
            <p className="text-xs text-text-secondary mb-3">u/{lead.author}</p>
            <button className="text-xs bg-primary text-white px-3 py-1.5 rounded font-medium hover:bg-primary-hover transition-colors">
              Reply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
