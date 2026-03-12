export default function MetricCard({ label, value, tone = 'rose' }) {
  const toneMap = {
    rose: 'from-rose-500/30 to-orange-400/10 text-rose-200',
    emerald: 'from-emerald-500/25 to-cyan-400/10 text-emerald-200',
    amber: 'from-amber-500/30 to-yellow-300/10 text-amber-200',
  };

  return (
    <div className={`rounded-[1.75rem] border border-white/10 bg-gradient-to-br p-5 ${toneMap[tone] || toneMap.rose}`}>
      <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{label}</p>
      <p className="mt-4 hero-text text-3xl font-bold text-white">{value}</p>
    </div>
  );
}
