import { useEffect, useState } from 'react';

import AppShell from '../components/AppShell';
import MetricCard from '../components/MetricCard';
import SectionCard from '../components/SectionCard';
import { fetchLatestResume, fetchSkillGap } from '../services/platformService';

export default function DashboardPage() {
  const [resume, setResume] = useState(null);
  const [gapAnalysis, setGapAnalysis] = useState(null);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const latestResume = await fetchLatestResume();
        setResume(latestResume);
        if (latestResume.target_role) {
          const gap = await fetchSkillGap(latestResume.target_role, latestResume.extracted_skills);
          setGapAnalysis(gap);
        }
      } catch {
        setResume(null);
      }
    }

    loadDashboard();
  }, []);

  return (
    <AppShell
      title="Career intelligence at operating speed"
      subtitle="Track resume strength, role readiness, and the highest-value learning actions from a single AI-assisted dashboard."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Resume skills" value={resume?.extracted_skills?.length || 0} tone="rose" />
        <MetricCard label="Target role" value={resume?.target_role || 'Unset'} tone="emerald" />
        <MetricCard label="Readiness" value={gapAnalysis ? `${gapAnalysis.readiness_score}%` : 'N/A'} tone="amber" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard
          title="Latest resume summary"
          subtitle="Structured extraction from your most recent uploaded resume."
        >
          {resume ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Technical skills</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {resume.extracted_skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-white/5 px-3 py-2 text-sm text-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Soft skills</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {resume.soft_skills.length ? (
                    resume.soft_skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-slate-500">Upload a richer resume to infer more communication indicators.</span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-slate-400">No resume has been uploaded yet. Use the Resume Lab to start the pipeline.</p>
          )}
        </SectionCard>

        <SectionCard title="Next best actions" subtitle="High-leverage moves based on your current platform state.">
          <div className="space-y-4 text-sm text-slate-300">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">Set a target role to unlock tailored skill-gap and learning recommendations.</div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">Run a mock interview after updating your resume to compare readiness with communication quality.</div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">Focus on missing skills with the highest overlap across your preferred role and current interests.</div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
