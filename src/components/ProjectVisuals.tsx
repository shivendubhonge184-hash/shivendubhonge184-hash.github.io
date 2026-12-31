import { Activity, BarChart3, HeartHandshake, Mic, ShieldAlert, Tractor } from 'lucide-react';
import type { ProjectVisualId } from '../data/portfolio';

export function ProjectVisual({ id }: { id: ProjectVisualId }) {
  switch (id) {
    case 'recruit-ready':
      return (
        <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0b1614] via-[#0b1116] to-[#080c10] p-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-emerald-300/80">
            <span className="flex items-center gap-1.5">
              <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
              PLACEMENT SUITE
            </span>
            <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 text-emerald-300">
              SUPABASE
            </span>
          </div>
          {/* Mini assessment analytics visual */}
          <div className="my-2 grid grid-cols-3 gap-2">
            {[
              { label: 'CODING', bar: 'w-4/5' },
              { label: 'TECH MCQ', bar: 'w-11/12' },
              { label: 'APTITUDE', bar: 'w-3/4' },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-emerald-400/15 bg-[#0e171a]/90 p-2"
              >
                <div className="font-mono text-[9px] text-[#7a8b99]">{m.label}</div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                  <div className={`h-full rounded-full bg-emerald-400/80 ${m.bar}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#5e6e7d]">
            <span>assessments · analytics</span>
            <span className="text-emerald-400/80">● READY</span>
          </div>
        </div>
      );

    case 'phishing-url':
      return (
        <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#17120a] via-[#0d1014] to-[#080b0e] p-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-amber-300/85">
            <span className="flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
              THREAT CLASSIFIER
            </span>
            <span className="rounded bg-amber-400/15 px-1.5 py-0.5 text-amber-300">
              DECISION TREE
            </span>
          </div>
          {/* URL scanner mockup */}
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0a0d11] px-2.5 py-1.5 font-mono text-[10px] text-[#8d9ba8]">
              <span className="truncate">http://verify-account-login[.]xyz</span>
              <span className="ml-2 shrink-0 rounded bg-amber-400/20 px-1.5 py-0.5 text-[9px] text-amber-300">
                FLAGGED
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[9px] text-[#6d7c8a]">
              <span className="rounded border border-white/[0.07] bg-white/[0.02] px-2 py-0.5">
                URL Features
              </span>
              <span>→</span>
              <span className="rounded border border-amber-400/25 bg-amber-400/10 px-2 py-0.5 text-amber-200">
                Flask API
              </span>
              <span>→</span>
              <span className="rounded border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-emerald-300">
                Verdict
              </span>
            </div>
          </div>
          <div className="font-mono text-[10px] text-[#5e6e7d]">
            python · flask · ml classification
          </div>
        </div>
      );

    case 'jarvis-voice':
      return (
        <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0a1419] via-[#0b1015] to-[#080b0e] p-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-cyan-300/85">
            <span className="flex items-center gap-1.5">
              <Mic className="h-3.5 w-3.5 text-cyan-400" />
              VOICE PIPELINE
            </span>
            <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 text-cyan-300">
              OLLAMA + WHISPER
            </span>
          </div>
          {/* Audio waveform bars */}
          <div className="flex h-14 items-center justify-center gap-1.5">
            {[28, 52, 76, 40, 92, 65, 84, 36, 70, 48, 86, 44, 60, 32].map((h, idx) => (
              <span
                key={idx}
                style={{ height: `${h}%` }}
                className="w-1.5 rounded-full bg-gradient-to-t from-cyan-500/40 via-cyan-400/80 to-emerald-300/80"
              />
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#667887]">
            <span>wake-word → whisper → ollama → elevenlabs</span>
          </div>
        </div>
      );

    case 'farmer-rental':
      return (
        <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0e1610] via-[#0b110f] to-[#080c0a] p-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-emerald-300/85">
            <span className="flex items-center gap-1.5">
              <Tractor className="h-3.5 w-3.5 text-emerald-400" />
              AGRI-RENTAL ACCESS
            </span>
            <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 text-emerald-200">
              EQUIPMENT
            </span>
          </div>
          {/* Equipment catalog tiles */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-emerald-400/15 bg-[#0f1914] p-2.5">
              <div className="font-mono text-[9px] text-emerald-300/80">MACHINERY</div>
              <div className="mt-1 text-xs font-medium text-[#dce5ec]">Tractors &amp; Tillers</div>
            </div>
            <div className="rounded-lg border border-emerald-400/15 bg-[#0f1914] p-2.5">
              <div className="font-mono text-[9px] text-emerald-300/80">TOOLS</div>
              <div className="mt-1 text-xs font-medium text-[#dce5ec]">Seasonal Rentals</div>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#607367]">
            <span>accessible farming equipment</span>
            <Activity className="h-3.5 w-3.5 text-emerald-400/70" />
          </div>
        </div>
      );

    case 'student-mental-health':
      return (
        <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0a1515] via-[#0b1114] to-[#080c0e] p-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-teal-300/85">
            <span className="flex items-center gap-1.5">
              <HeartHandshake className="h-3.5 w-3.5 text-teal-400" />
              CAMPUS WELL-BEING
            </span>
            <span className="rounded bg-teal-400/15 px-1.5 py-0.5 text-teal-200">
              STUDENT CARE
            </span>
          </div>
          {/* Calm support hub card */}
          <div className="rounded-xl border border-teal-400/20 bg-[#0d181a]/90 p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#e2ecef]">
                Higher-Education Support Space
              </span>
              <span className="h-2 w-2 rounded-full bg-teal-400" />
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-[#7e959a]">
              Accessible guidance &amp; student well-being resources
            </p>
          </div>
          <div className="font-mono text-[10px] text-[#5e7378]">
            well-being · accessibility · higher education
          </div>
        </div>
      );
  }
}
