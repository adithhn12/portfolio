import React, { useState } from 'react';
import { Bot, CheckCircle2, FileText, Globe2 } from 'lucide-react';

type ProfileKey = 'student' | 'farmer' | 'senior';
type LangKey = 'en' | 'kn' | 'hi';

const LANG_LABELS: Record<LangKey, { name: string; greeting: string }> = {
  en: { name: 'English', greeting: 'Showing schemes passing all structured profile checks:' },
  kn: { name: 'ಕನ್ನಡ', greeting: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದುವ ಯೋಜನೆಗಳು:' },
  hi: { name: 'हिन्दी', greeting: 'आपकी प्रोफ़ाइल के अनुरूप योजनाएँ:' }
};

const PROFILES: Record<
  ProfileKey,
  {
    label: string;
    criteria: string;
    scheme: string;
    similarity: string;
    checks: string[];
    docs: string[];
  }
> = {
  student: {
    label: 'College Student',
    criteria: 'Age 21 · Karnataka · Education',
    scheme: 'Post-Matric Scholarship Scheme',
    similarity: '0.89 TF-IDF match',
    checks: ['Age range: Pass', 'State residence: Pass', 'Occupation / Student: Pass'],
    docs: ['Bonafide Certificate', 'Income Certificate', 'Bank Passbook']
  },
  farmer: {
    label: 'Smallholder Farmer',
    criteria: 'Rural · Agriculture · BPL',
    scheme: 'PM-KISAN & Crop Insurance Support',
    similarity: '0.92 TF-IDF match',
    checks: ['Rural residence: Pass', 'Farmer occupation: Pass', 'BPL / Income limit: Pass'],
    docs: ['Land Record (RTC)', 'Bank Account Details', 'Identity Proof']
  },
  senior: {
    label: 'Senior Citizen',
    criteria: 'Age 65+ · Pension & Healthcare',
    scheme: 'Indira Gandhi National Old Age Pension',
    similarity: '0.87 TF-IDF match',
    checks: ['Age >= 60: Pass', 'Income threshold: Pass', 'State category: Pass'],
    docs: ['Age Proof Certificate', 'Income / BPL Card', 'Passport Photograph']
  }
};

export const SchemeSathiAISimulator: React.FC = () => {
  const [profile, setProfile] = useState<ProfileKey>('student');
  const [lang, setLang] = useState<LangKey>('en');
  const current = PROFILES[profile];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-emerald-300">
            <Bot className="h-4 w-4" />
            <span className="text-xs font-mono uppercase tracking-wider">SchemeSathi AI · Telegram Bot Preview</span>
          </div>
          <h4 className="mt-2 text-lg font-bold text-slate-100">Structured eligibility & scheme discovery</h4>
          <p className="mt-1 text-xs text-slate-400">4,693 Indian Central & State schemes · TF-IDF local retrieval</p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 p-1">
          <Globe2 className="mx-1.5 h-3.5 w-3.5 text-slate-400" />
          {(Object.keys(LANG_LABELS) as LangKey[]).map((k) => (
            <button
              key={k}
              onClick={() => setLang(k)}
              className={`rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                lang === k ? 'bg-[#f3e600] text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {LANG_LABELS[k].name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Sample citizen profile">
        {(Object.keys(PROFILES) as ProfileKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setProfile(key)}
            className={`rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${
              profile === key
                ? 'border-emerald-400 bg-emerald-400 font-semibold text-slate-950'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
            }`}
          >
            {PROFILES[key].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#10121a] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <span className="block text-[11px] font-mono text-emerald-300">{LANG_LABELS[lang].greeting}</span>
            <h5 className="mt-1 text-sm font-bold text-slate-100">{current.scheme}</h5>
            <span className="text-[11px] text-slate-400">{current.criteria}</span>
          </div>
          <span className="rounded border border-cyan-800/40 bg-cyan-950/30 px-2 py-0.5 text-[10px] font-mono text-cyan-300">
            {current.similarity}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-950/80 p-3">
            <span className="text-[10px] font-mono uppercase text-slate-500">Structured Eligibility Checks</span>
            <ul className="space-y-1.5">
              {current.checks.map((check) => (
                <li key={check} className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-950/80 p-3">
            <span className="text-[10px] font-mono uppercase text-slate-500">Document-Readiness Checklist</span>
            <ul className="space-y-1.5">
              {current.docs.map((doc) => (
                <li key={doc} className="flex items-center gap-2 text-xs text-slate-300">
                  <FileText className="h-3.5 w-3.5 text-[#f3e600] shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
