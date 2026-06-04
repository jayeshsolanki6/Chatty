
export const Icon = () => {
  return (
    <div className="rounded-[28px] p-1 flex flex-col items-center gap-0.5">
        
        {/* Top Dots */}
        <div className="flex gap-0.5">
          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
        </div>

        {/* Bottom Dots */}
        <div className="flex gap-0.5">
          <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-neutral"></div>
        </div>
      </div>
  )
}
