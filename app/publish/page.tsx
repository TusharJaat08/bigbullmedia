'use client';

import { Plus } from 'lucide-react';

export default function PublishPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <button className="px-3 py-1.5 bg-white border border-border rounded text-sm">Week</button>
          <button className="px-3 py-1.5 bg-white border border-border rounded text-sm">Month</button>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium">
          <Plus size={16} /> Compose Post
        </button>
      </div>
      <div className="bg-white border border-border rounded-xl p-8 text-center text-text-tertiary">
        <p>Content calendar coming soon...</p>
      </div>
    </div>
  );
}
