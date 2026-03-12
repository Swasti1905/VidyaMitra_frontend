export default function SectionCard({ title, subtitle, children }) {
  return (
    <section className="glass-card rounded-[2rem] p-6 shadow-panel md:p-8">
      <div className="mb-6">
        <h2 className="hero-text text-2xl font-semibold text-white">{title}</h2>
        {subtitle ? <p className="mt-2 text-sm text-slate-400">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}
