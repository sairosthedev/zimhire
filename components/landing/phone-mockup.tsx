import { BadgeCheck } from "lucide-react"

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[280px]">
      {/* Device frame */}
      <div className="rounded-[2.5rem] border-[6px] border-[#1A1A1A] bg-[#1A1A1A] p-2 shadow-2xl shadow-black/25">
        <div className="overflow-hidden rounded-[2rem] bg-white">
          {/* Status bar */}
          <div className="flex items-center justify-between bg-[#F4F7F6] px-5 py-2.5 text-[10px] font-medium text-[#1A1A1A]/60">
            <span>9:41</span>
            <div className="h-5 w-16 rounded-full bg-[#1A1A1A]" />
            <span>100%</span>
          </div>

          {/* App screen */}
          <div className="space-y-4 px-4 pb-6 pt-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#1B4D3E]">ZimHire</span>
              <span className="rounded-full bg-[#2D8A5B]/15 px-2 py-0.5 text-[9px] font-medium text-[#2D8A5B]">
                AI Match
              </span>
            </div>

            <div className="rounded-2xl border border-[#E8EDEB] bg-[#F9FBFA] p-4">
              <p className="text-[10px] font-medium uppercase tracking-wider text-[#1A1A1A]/50">
                Match score
              </p>
              <div className="mt-3 flex items-center gap-4">
                <div className="relative flex size-20 items-center justify-center">
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 80 80">
                    <circle
                      cx="40"
                      cy="40"
                      r="34"
                      fill="none"
                      stroke="#E8EDEB"
                      strokeWidth="6"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="34"
                      fill="none"
                      stroke="#2D8A5B"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 34 * 0.94} ${2 * Math.PI * 34}`}
                    />
                  </svg>
                  <span className="text-2xl font-bold text-[#1B4D3E]">94%</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug text-[#1A1A1A]">
                    Senior Frontend Engineer
                  </p>
                  <p className="mt-0.5 text-xs text-[#1A1A1A]/55">
                    Sasai Technologies
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-medium text-[#2D8A5B]">
                    <BadgeCheck className="size-3" />
                    Verified employer
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {["React", "TypeScript", "Next.js"].map((skill) => (
                <div
                  key={skill}
                  className="flex items-center justify-between rounded-lg bg-[#F4F7F6] px-3 py-2"
                >
                  <span className="text-xs text-[#1A1A1A]/70">{skill}</span>
                  <span className="text-xs font-semibold text-[#2D8A5B]">Match</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-[#1B4D3E] py-2.5 text-center text-xs font-semibold text-white">
              Apply now
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
