import { useState } from 'react';

import AppShell from '../components/AppShell';
import SectionCard from '../components/SectionCard';
import { startInterview, submitInterviewAnswer } from '../services/platformService';
import { ROLE_OPTIONS } from '../utils/constants';

export default function InterviewPage() {
  const [role, setRole] = useState('Software Developer');
  const [session, setSession] = useState(null);
  const [activeQuestionId, setActiveQuestionId] = useState(1);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);

  async function handleStart() {
    const data = await startInterview(role);
    setSession(data);
    setActiveQuestionId(data.questions[0]?.id || 1);
    setFeedback(null);
    setAnswer('');
  }

  async function handleSubmit() {
    const data = await submitInterviewAnswer(session.session_id, activeQuestionId, answer);
    setFeedback(data);
  }

  const activeQuestion = session?.questions.find((question) => question.id === activeQuestionId);

  return (
    <AppShell
      title="AI mock interview simulator"
      subtitle="Generate role-specific interview prompts, submit answers, and receive structured feedback on confidence, clarity, relevance, and communication."
    >
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <SectionCard title="Interview setup" subtitle="Choose a role and start a structured mock interview session.">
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

          <button
            type="button"
            onClick={handleStart}
            className="mt-6 rounded-2xl bg-rose-500 px-5 py-3 font-semibold text-white transition hover:bg-rose-400"
          >
            Start interview
          </button>

          {session ? (
            <div className="mt-6 space-y-3">
              {session.questions.map((question) => (
                <button
                  key={question.id}
                  type="button"
                  onClick={() => setActiveQuestionId(question.id)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    activeQuestionId === question.id
                      ? 'border-rose-400 bg-rose-500/10 text-white'
                      : 'border-white/10 bg-white/5 text-slate-300'
                  }`}
                >
                  Q{question.id}. {question.focus_area}
                </button>
              ))}
            </div>
          ) : null}
        </SectionCard>

        <SectionCard title="Answer workspace" subtitle="Use concrete examples, decisions, and outcomes to get stronger AI feedback.">
          {activeQuestion ? (
            <>
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 text-slate-200">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Question</p>
                <p className="mt-3 text-lg leading-8">{activeQuestion.prompt}</p>
              </div>

              <textarea
                className="mt-6 min-h-44 w-full rounded-[1.75rem] border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition focus:border-emerald-400"
                placeholder="Write your answer with context, action, and impact."
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
              />

              <button
                type="button"
                onClick={handleSubmit}
                className="mt-4 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Analyze answer
              </button>

              {feedback ? (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                    <p className="mb-3 uppercase tracking-[0.25em] text-slate-400">Scores</p>
                    <ul className="space-y-2">
                      <li>Confidence: {feedback.confidence}</li>
                      <li>Clarity: {feedback.clarity}</li>
                      <li>Relevance: {feedback.relevance}</li>
                      <li>Communication: {feedback.communication}</li>
                    </ul>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                    <p className="mb-3 uppercase tracking-[0.25em] text-slate-400">Improvement suggestions</p>
                    <ul className="space-y-2">
                      {feedback.improvement_suggestions.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </div>
              ) : null}
            </>
          ) : (
            <p className="text-slate-400">Start an interview session to open the question and feedback workflow.</p>
          )}
        </SectionCard>
      </div>
    </AppShell>
  );
}
