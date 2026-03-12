import { useEffect, useMemo, useState } from 'react';

import AppShell from '../components/AppShell';
import SectionCard from '../components/SectionCard';
import SkillBarChart from '../components/SkillBarChart';
import { fetchLatestResume, fetchSkillGap } from '../services/platformService';
import { ROLE_OPTIONS } from '../utils/constants';

export default function SkillsPage() {
  const [role, setRole] = useState('Software Developer');
  const [resumeSkills, setResumeSkills] = useState([]);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    fetchLatestResume()
      .then((resume) => {
        setResumeSkills(resume.extracted_skills || []);
        if (resume.target_role) {
          setRole(resume.target_role);
        }
      })
      .catch(() => null);
  }, []);

  async function runAnalysis() {
    const data = await fetchSkillGap(role, resumeSkills);
    setAnalysis(data);
  }

  const chartData = useMemo(
    () => [
      { name: 'Matched', value: analysis?.matched_skills?.length || 0 },
      { name: 'Missing', value: analysis?.missing_skills?.length || 0 },
      { name: 'Readiness', value: analysis?.readiness_score || 0 },
    ],
    [analysis],
  );

  return (
    <AppShell
      title="Skill gap detection"
      subtitle="Compare extracted resume skills against role-specific requirements and turn the gaps into a focused improvement plan."
    >
      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <SectionCard title="Gap analysis controls" subtitle="Use your uploaded resume skills or adjust the target role first.">
          <select
            className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-rose-400"
            value={role}
            onChange={(event) => setRole(event.target.value)}
          >
            {ROLE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Current skills</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {resumeSkills.length ? (
                resumeSkills.map((skill) => (
                  <span key={skill} className="rounded-full bg-white/5 px-3 py-2 text-sm text-slate-200">
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-sm text-slate-500">Upload a resume to import detected skills.</span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={runAnalysis}
            className="mt-6 rounded-2xl bg-rose-500 px-5 py-3 font-semibold text-white transition hover:bg-rose-400"
          >
            Run analysis
          </button>
        </SectionCard>

        <SectionCard title="Readiness view" subtitle="Hybrid rule-based AI output for matched skills, missing skills, and learning priorities.">
          {analysis ? (
            <div className="space-y-8">
              <SkillBarChart data={chartData} />
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">Matched skills</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {analysis.matched_skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm uppercase tracking-[0.25em] text-rose-300">Missing skills</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {analysis.missing_skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                  <p className="mb-3 text-sm uppercase tracking-[0.25em] text-slate-400">Recommended topics</p>
                  <ul className="space-y-2">
                    {analysis.recommended_topics.map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                  <p className="mb-3 text-sm uppercase tracking-[0.25em] text-slate-400">Improvement suggestions</p>
                  <ul className="space-y-2">
                    {analysis.improvement_suggestions.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-slate-400">Run a gap analysis to populate readiness metrics and missing skills.</p>
          )}
        </SectionCard>
      </div>
    </AppShell>
  );
}
