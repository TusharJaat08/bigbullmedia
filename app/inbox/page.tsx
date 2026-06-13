'use client';

import { MessageSquare } from 'lucide-react';

export default function InboxPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex gap-2 mb-6">
        {['All', 'Mentions', 'Comments', 'DMs'].map((tab) => (
          <button key={tab} className={`px-3 py-1.5 text-sm ${tab === 'All' ? 'bg-primary text-white' : 'bg-white border border-border text-text-primary'} rounded`}>
            {tab}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4 h-96">
        <div className="bg-white border border-border rounded-lg overflow-y-auto">
          <div className="p-4 text-text-tertiary text-sm">No messages</div>
        </div>
        <div className="col-span-2 bg-white border border-border rounded-lg p-8 text-center text-text-tertiary">
          <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a message to view</p>
        </div>
      </div>
    </div>
  );
}
