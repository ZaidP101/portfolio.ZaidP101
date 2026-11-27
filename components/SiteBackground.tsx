export function SiteBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-background" />

      <div
        className="absolute -left-40 -top-56 h-[42rem] w-[42rem] animate-aurora rounded-full opacity-30 blur-[130px] dark:opacity-45"
        style={{
          background:
            "radial-gradient(circle at center, hsl(var(--primary)) 0%, hsl(var(--primary) / 0.3) 40%, transparent 70%)",
        }}
      />
      <div
        className="absolute -right-52 top-10 h-[38rem] w-[38rem] animate-aurora-reverse rounded-full opacity-25 blur-[130px] dark:opacity-40"
        style={{
          background:
            "radial-gradient(circle at center, hsl(var(--accent-2)) 0%, hsl(var(--accent-2) / 0.28) 42%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-22rem] left-1/3 h-[34rem] w-[34rem] animate-aurora rounded-full opacity-20 blur-[140px] dark:opacity-30"
        style={{
          background:
            "radial-gradient(circle at center, hsl(var(--accent-3)) 0%, hsl(var(--accent-3) / 0.22) 45%, transparent 72%)",
          animationDelay: "-7s",
        }}
      />

      <div
        className="absolute inset-0 bg-grid opacity-70"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, #000 20%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, #000 20%, transparent 78%)",
        }}
      />

      <div className="absolute inset-0 bg-noise opacity-[0.03] dark:opacity-[0.05]" />

      <div
        className="absolute inset-x-0 bottom-0 h-64"
        style={{
          background:
            "linear-gradient(to top, hsl(var(--background)) 0%, transparent 100%)",
        }}
      />

      <span className="absolute left-[18%] top-[22%] h-1 w-1 rounded-full bg-accent-2 shadow-[0_0_12px_2px_hsl(var(--accent-2))] animate-pulse-glow" />
      <span
        className="absolute right-[22%] top-[18%] h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_16px_3px_hsl(var(--primary))] animate-pulse-glow"
        style={{ animationDelay: "-1.8s" }}
      />
      <span
        className="absolute left-[62%] top-[46%] h-1 w-1 rounded-full bg-accent-3 shadow-[0_0_12px_2px_hsl(var(--accent-3))] animate-pulse-glow"
        style={{ animationDelay: "-3.2s" }}
      />
      <span
        className="absolute left-[9%] top-[62%] h-1.5 w-1.5 rounded-full bg-accent-2/80 shadow-[0_0_14px_2px_hsl(var(--accent-2))] animate-pulse-glow"
        style={{ animationDelay: "-2.4s" }}
      />
    </div>
  );
}
