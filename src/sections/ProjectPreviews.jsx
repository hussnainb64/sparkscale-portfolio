import { Scale, Sparkles } from 'lucide-react'

/*
 * Illustrative interface compositions built in CSS — not screenshots, and they
 * deliberately carry no figures, so nothing here implies invented metrics.
 */

function Frame({ title, children }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-violet/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-mint/50" />
        <span className="ml-3 truncate font-mono text-[10px] text-mute">{title}</span>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  )
}

const line = 'h-2 rounded-full bg-white/10'

export function InventoryPreview() {
  const bars = [38, 62, 47, 80, 55, 92, 68, 74, 50, 86, 63, 96]
  return (
    <Frame title="Jalalpur Interior Wall Trend — Dashboard">
      <div className="grid h-full grid-cols-[30%_1fr] sm:grid-cols-[24%_1fr]">
        <aside className="border-r border-white/10 p-3 sm:p-4">
          <div className="mb-5 h-3 w-3/4 rounded-full bg-bone/70" />
          {['Dashboard', 'Inventory', 'Billing', 'Customers', 'Stock', 'Reports'].map((l, i) => (
            <div
              key={l}
              className={`mb-1.5 rounded-md px-2 py-1.5 text-[9px] sm:text-[10px] ${i === 0 ? 'bg-white/10 text-bone' : 'text-mute'}`}
            >
              {l}
            </div>
          ))}
        </aside>
        <div className="flex flex-col gap-3 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <div className={`${line} w-1/3`} />
            <div className="h-5 w-16 rounded-full bg-aurora" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-white/10 p-2.5">
                <div className={`${line} w-1/2`} />
                <div className="mt-3 h-3 w-3/4 rounded-full bg-bone/60" />
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-1.5 rounded-lg border border-white/10 p-3">
            {bars.map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-sm ${i === bars.length - 1 ? 'bg-gradient-to-t from-violet to-mint' : 'bg-bone/25'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="space-y-2 rounded-lg border border-white/10 p-3">
            {[70, 55, 82].map((w, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-white/20" />
                <div className={line} style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  )
}

export function LegalPreview() {
  return (
    <Frame title="Lexify — Notice Generator">
      <div className="grid h-full grid-cols-[42%_1fr]">
        <div className="flex flex-col gap-3 border-r border-white/10 p-3 sm:p-4">
          {['Notice type', 'Recipient', 'Facts of the matter'].map((l, i) => (
            <div key={l}>
              <div className="mb-1.5 text-[9px] text-mute sm:text-[10px]">{l}</div>
              <div className={`rounded-md border border-white/10 ${i === 2 ? 'h-14' : 'h-6'}`} />
            </div>
          ))}
          <div className="mt-auto flex items-center gap-2 rounded-md border border-violet/40 bg-violet/10 px-2.5 py-2 text-[9px] text-bone sm:text-[10px]">
            <Sparkles className="h-3 w-3 text-glow" aria-hidden /> AI assist
          </div>
          <div className="flex -space-x-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-5 w-5 rounded-full border border-ink-3 bg-white/20" />
            ))}
            <span className="pl-3 text-[9px] leading-5 text-mute">Lawyer directory</span>
          </div>
        </div>
        <div className="flex min-w-0 items-center justify-center overflow-hidden bg-white/[0.02] p-3 sm:p-5">
          <div className="flex h-full w-full max-w-[240px] flex-col overflow-hidden rounded-md bg-bone p-3 text-ink shadow-2xl sm:p-4">
            <div className="flex items-center justify-between">
              <Scale className="h-3.5 w-3.5" aria-hidden />
              <div className="h-1.5 w-8 rounded-full bg-ink/20" />
            </div>
            <div className="mt-3 text-center font-display text-[8px] font-semibold uppercase tracking-[0.2em] sm:text-[9px]">
              Legal Notice
            </div>
            {[
              [100, 92, 96, 70],
              [100, 88, 94, 60],
            ].map((para, pi) => (
              <div key={pi} className="mt-3 space-y-1.5">
                {para.map((w, i) => (
                  <div key={i} className="h-1 rounded-full bg-ink/15" style={{ width: `${w}%` }} />
                ))}
              </div>
            ))}
            <div className="mt-auto flex items-end justify-between">
              <div className="h-px w-12 bg-ink/40" />
              <span className="h-3 w-3 bg-spark [clip-path:polygon(50%_0,62%_38%,100%_50%,62%_62%,50%_100%,38%_62%,0_50%,38%_38%)]" />
            </div>
          </div>
        </div>
      </div>
    </Frame>
  )
}
