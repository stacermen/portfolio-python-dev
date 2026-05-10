import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

export function Aurora({ className }: Props) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute -top-1/3 left-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 rounded-full conic-glow animate-[aurora_18s_ease-in-out_infinite_alternate]" />
      <div className="absolute bottom-[-30%] right-[-10%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--cyan)/0.35),transparent_60%)] blur-3xl" />
      <div className="absolute left-[-10%] top-1/3 h-[40vmax] w-[40vmax] rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--magenta)/0.28),transparent_60%)] blur-3xl" />
    </div>
  );
}
