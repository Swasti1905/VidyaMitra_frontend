import { useEffect, useState } from 'react';

import AppShell from '../components/AppShell';
import SectionCard from '../components/SectionCard';
import { fetchLatestResume, fetchLearningRecommendations } from '../services/platformService';
import { ROLE_OPTIONS } from '../utils/constants';

export default function LearningPage() {
  const [role, setRole] = useState('Software Developer');
  const [skills, setSkills] = useState([]);
  const [resources, setResources] = useState([]);

  useEffect(() => {
    fetchLatestResume()
      .then((resume) => {
        setSkills(resume.extracted_skills || []);
        if (resume.target_role) {
          setRole(resume.target_role);
        }
      })
      .catch(() => null);
  }, []);

  async function handleFetch() {
    const data = await fetchLearningRecommendations(role, skills);
    setResources(data.resources);
  }

  return (
    <AppShell
      title="Personalized learning roadmap"
      subtitle="Turn missing skills into curated courses, certifications, and estimated study windows with a role-specific learning feed."
    >
      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <SectionCard title="Recommendation inputs" subtitle="Recommendations use the role and your latest imported resume skills.">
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
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Skills in scope</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.length ? skills.map((skill) => <span key={skill} className="rounded-full bg-white/5 px-3 py-2 text-sm text-slate-200">{skill}</span>) : <span className="text-sm text-slate-500">Upload a resume to pull your current skill inventory.</span>}
            </div>
          </div>

          <button
            type="button"
            onClick={handleFetch}
            className="mt-6 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Build learning roadmap
          </button>
        </SectionCard>

        <SectionCard title="Recommended learning resources" subtitle="Structured recommendations with difficulty and estimated learning time.">
          {resources.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {resources.map((resource) => (
                <div key={resource.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                  <p className="hero-text text-xl font-semibold text-white">{resource.title}</p>
                  <p className="mt-3 text-sm text-slate-400">{resource.provider}</p>
                  <div className="mt-4 flex gap-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                    <span>{resource.difficulty}</span>
                    <span>{resource.estimated_learning_time}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {resource.focus_skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400">Generate recommendations to populate a tailored learning roadmap.</p>
          )}
        </SectionCard>
      </div>
    </AppShell>
  );
}
