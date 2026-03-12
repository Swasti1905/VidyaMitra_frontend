import { useEffect, useState } from 'react';

import AppShell from '../components/AppShell';
import SectionCard from '../components/SectionCard';
import { fetchCareerRecommendations, fetchLatestResume } from '../services/platformService';
import { INTEREST_SUGGESTIONS } from '../utils/constants';

export default function CareerPage() {
  const [resumeSkills, setResumeSkills] = useState([]);
  const [interests, setInterests] = useState('data science, analytics');
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    fetchLatestResume()
      .then((resume) => setResumeSkills(resume.extracted_skills || []))
      .catch(() => null);
  }, []);

  async function handleRecommend() {
    const data = await fetchCareerRecommendations(
      resumeSkills,
      interests.split(',').map((item) => item.trim()).filter(Boolean),
    );
    setRecommendations(data.paths);
  }

  return (
    <AppShell
      title="Career path recommendation engine"
      subtitle="Blend current skill inventory with stated interests to surface viable roles, required skills, certifications, and roadmaps."
    >
      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <SectionCard title="Preference input" subtitle="Interests are freeform, but concise role themes work best.">
          <textarea
            className="min-h-40 w-full rounded-[1.75rem] border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition focus:border-rose-400"
            value={interests}
            onChange={(event) => setInterests(event.target.value)}
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {INTEREST_SUGGESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                className="rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-emerald-300 hover:text-white"
                onClick={() => setInterests((current) => `${current}, ${item}`)}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleRecommend}
            className="mt-6 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Generate recommendations
          </button>
        </SectionCard>

        <SectionCard title="Recommended paths" subtitle="Highest-fit roles based on skills and interest overlap.">
          {recommendations.length ? (
            <div className="space-y-4">
              {recommendations.map((path) => (
                <div key={path.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <h3 className="hero-text text-2xl font-semibold text-white">{path.title}</h3>
                    <span className="rounded-full bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{path.confidence_score}% fit</span>
                  </div>
                  <p className="mt-4 text-sm uppercase tracking-[0.25em] text-slate-400">Required skills</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {path.required_skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-white/5 px-3 py-2 text-sm text-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2 text-sm text-slate-300">
                    <div>
                      <p className="mb-2 uppercase tracking-[0.25em] text-slate-400">Certifications</p>
                      <ul className="space-y-2">
                        {path.recommended_certifications.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2 uppercase tracking-[0.25em] text-slate-400">Learning roadmap</p>
                      <ul className="space-y-2">
                        {path.learning_roadmap.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400">Generate recommendations to see role fit and suggested roadmaps.</p>
          )}
        </SectionCard>
      </div>
    </AppShell>
  );
}
