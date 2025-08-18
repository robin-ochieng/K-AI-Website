import React from 'react';

export default function SkeletonSection({ height = 'py-20' }) {
  return (
    <section className={`${height} w-full bg-slate-900`} aria-hidden="true">
      <div className="container mx-auto px-4">
        <div className="h-12 w-48 bg-slate-800/60 rounded mb-6 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-40 bg-slate-800/40 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}
