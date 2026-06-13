'use client';

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '@/components/StatCard';

const volume14 = [
  { d: 1, v: 12 }, { d: 2, v: 14 }, { d: 3, v: 9 },
  { d: 4, v: 18 }, { d: 5, v: 21 }, { d: 6, v: 17 }, { d: 7, v: 24 },
  { d: 8, v: 19 }, { d: 9, v: 16 }, { d: 10, v: 22 },
  { d: 11, v: 20 }, { d: 12, v: 25 }, { d: 13, v: 23 }, { d: 14, v: 28 }
];

const topSubreddits = [
  { name: 'r/entrepreneur', count: 42 },
  { name: 'r/smallbusiness', count: 38 },
  { name: 'r/startups', count: 35 },
  { name: 'r/forhire', count: 28 },
  { name: 'r/hiring', count: 24 }
];

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Today's Leads" value="18" trend="+8 this hour" />
        <StatCard label="High Intent (7+)" value="42" trend="+12% this week" />
        <StatCard label="Last Hour" value="3" trend="Real-time" />
        <StatCard label="Top Subreddit" value="r/entrepreneur" trend="42 leads" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-border rounded-xl p-5">
          <p className="text-xs uppercase tracking-wider text-text-tertiary mb-1">Lead Volume</p>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Last 14 Days</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={volume14}>
              <CartesianGrid stroke="#e6e8ec" vertical={false} />
              <XAxis dataKey="d" tick={{ fill: '#8c95a8', fontSize: 10 }} />
              <YAxis tick={{ fill: '#8c95a8', fontSize: 10 }} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e6e8ec' }} />
              <Line type="monotone" dataKey="v" stroke="#2BB656" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-border rounded-xl p-5">
          <p className="text-xs uppercase tracking-wider text-text-tertiary mb-1">Top Subreddits</p>
          <h3 className="text-lg font-semibold text-text-primary mb-4">By Lead Count</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={topSubreddits}>
              <CartesianGrid stroke="#e6e8ec" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#8c95a8', fontSize: 10 }} />
              <YAxis tick={{ fill: '#8c95a8', fontSize: 10 }} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e6e8ec' }} />
              <Bar dataKey="count" fill="#2BB656" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
