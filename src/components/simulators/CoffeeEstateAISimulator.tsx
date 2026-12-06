import React, { useState } from 'react';
import { Sprout, Users, ClipboardCheck, RotateCcw } from 'lucide-react';

type SectionProfile = 'mixed' | 'ripe' | 'early';

const profiles: Record<
  SectionProfile,
  {
    label: string;
    sectionName: string;
    harvestStatus: string;
    recommendedWorkers: number;
    targetKg: number;
    counts: { name: string; count: number; color: string }[];
    recommendation: string;
    processing: string;
  }
> = {
  mixed: {
    label: 'Block A · Mixed maturity',
    sectionName: 'North Slope (4.2 ha)',
    harvestStatus: 'In Progress',
    recommendedWorkers: 6,
    targetKg: 420,
    counts: [
      { name: 'Red · prime ripe', count: 18, color: 'bg-rose-400' },
      { name: 'Yellow · semi-ripe', count: 12, color: 'bg-amber-300' },
      { name: 'Green · unripe', count: 10, color: 'bg-emerald-400' },
      { name: 'Dark brown · overripe', count: 4, color: 'bg-orange-700' },
      { name: 'Low visibility · excluded', count: 3, color: 'bg-slate-500' }
    ],
    recommendation: 'Selective picking · 6 workers',
    processing: 'Separate ripe cherries; review lot quality before choosing washed or natural processing.'
  },
  ripe: {
    label: 'Block B · Mostly ripe',
    sectionName: 'Shade Canopy (3.5 ha)',
    harvestStatus: 'Ready to Start',
    recommendedWorkers: 10,
    targetKg: 680,
    counts: [
      { name: 'Red · prime ripe', count: 28, color: 'bg-rose-400' },
      { name: 'Yellow · semi-ripe', count: 7, color: 'bg-amber-300' },
      { name: 'Green · unripe', count: 3, color: 'bg-emerald-400' },
      { name: 'Dark brown · overripe', count: 2, color: 'bg-orange-700' },
      { name: 'Low visibility · excluded', count: 2, color: 'bg-slate-500' }
    ],
    recommendation: 'Full cluster harvest · 10 workers',
    processing: 'High ripe share in this section; prioritize immediate pulping for washed-route lots.'
  },
  early: {
    label: 'Block C · Mostly unripe',
    sectionName: 'Young Plot (2.8 ha)',
    harvestStatus: 'Not Started',
    recommendedWorkers: 2,
    targetKg: 140,
    counts: [
      { name: 'Red · prime ripe', count: 5, color: 'bg-rose-400' },
      { name: 'Yellow · semi-ripe', count: 9, color: 'bg-amber-300' },
      { name: 'Green · unripe', count: 25, color: 'bg-emerald-400' },
      { name: 'Dark brown · overripe', count: 1, color: 'bg-orange-700' },
      { name: 'Low visibility · excluded', count: 4, color: 'bg-slate-500' }
    ],
    recommendation: 'Hold broad picking · 2 scouts',
    processing: 'Most visible cherries remain green; re-evaluate section ripeness before full dispatch.'
  }
};

export const CoffeeEstateAISimulator: React.FC = () => {
  const [profile, setProfile] = useState<SectionProfile>('mixed');
  const current = profiles[profile];
  const evaluable = current.counts.slice(0, 4).reduce((sum, item) => sum + item.count, 0);
  const ripeShare = Math.round(((current.counts[0].count + current.counts[1].count) / evaluable) * 100);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-emerald-300">
            <Sprout className="h-4 w-4" />
            <span className="text-xs font-mono uppercase tracking-wider">CoffeeEstate-AI · V2 Operations Preview</span>
          </div>
          <h4 className="mt-2 text-lg font-bold text-slate-100">Section ripeness, harvest & labour preview</h4>
          <p className="mt-1 text-xs text-slate-400">
            Inspect how Faster R-CNN (ResNet50-FPN) &amp; YOLOv8 cherry counts drive harvest readiness and worker allocation.
          </p>
        </div>
        <span className="rounded-full border border-emerald-800/50 bg-emerald-950/30 px-2.5 py-1 text-[10px] font-mono text-emerald-200">
          Faster R-CNN · V2 Ops
        </span>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Sample estate section">
        {(Object.keys(profiles) as SectionProfile[]).map((key) => (
          <button
            key={key}
            onClick={() => setProfile(key)}
            className={`rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${
              profile === key
                ? 'border-emerald-400 bg-emerald-400 font-semibold text-slate-950'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
            }`}
          >
            {profiles[key].label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#10121a] p-4 space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase text-slate-500">Selected Estate Section</span>
            <div className="text-sm font-semibold text-slate-100">{current.sectionName}</div>
            <span className="inline-block rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-[10px] font-mono text-cyan-300">
              Harvest: {current.harvestStatus}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
              <span className="flex items-center gap-1 text-[10px] font-mono uppercase text-slate-500">
                <Users className="h-3 w-3 text-emerald-400" /> Workers
              </span>
              <span className="mt-1 block text-lg font-bold text-slate-100">{current.recommendedWorkers}</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
              <span className="flex items-center gap-1 text-[10px] font-mono uppercase text-slate-500">
                <ClipboardCheck className="h-3 w-3 text-[#f3e600]" /> Target
              </span>
              <span className="mt-1 block text-lg font-bold text-slate-100">{current.targetKg} kg</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
            <RotateCcw className="h-3 w-3" /> Illustrative V2 section data · no live inference
          </span>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-800 bg-[#10121a] p-4">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <span className="block text-[10px] font-mono uppercase text-slate-500">Evaluable cherries</span>
              <span className="text-2xl font-bold text-slate-100">{evaluable}</span>
            </div>
            <div className="text-right">
              <span className="block text-[10px] font-mono uppercase text-slate-500">Red + yellow share</span>
              <span className="text-xl font-bold text-amber-200">{ripeShare}%</span>
            </div>
          </div>

          <div className="space-y-2">
            {current.counts.map((item) => (
              <div key={item.name} className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-slate-300">
                  <span>{item.name}</span>
                  <span>{item.count}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${Math.min(100, Math.round((item.count / 30) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3 text-xs space-y-1">
            <div className="font-semibold text-emerald-300">{current.recommendation}</div>
            <p className="text-slate-400 leading-relaxed">{current.processing}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
