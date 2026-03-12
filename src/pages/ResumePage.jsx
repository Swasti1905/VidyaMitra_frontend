import { useEffect, useState } from 'react';

import AppShell from '../components/AppShell';
import SectionCard from '../components/SectionCard';
import { fetchLatestResume, updateTargetRole, uploadResume } from '../services/platformService';
import { ROLE_OPTIONS } from '../utils/constants';

export default function ResumePage() {
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState('');
  const [selectedRole, setSelectedRole] = useState('Software Developer');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchLatestResume().then(setResume).catch(() => null);
  }, []);

  async function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setUploading(true);
    setMessage('');
    try {
      const data = await uploadResume(file);
      setResume(data);
      setSelectedRole(data.target_role || selectedRole);
      setMessage('Resume processed successfully.');
    } catch (error) {
      setMessage(error.response?.data?.detail || 'Resume upload failed.');
    } finally {
      setUploading(false);
    }
  }

  async function handleRoleUpdate() {
    try {
      const data = await updateTargetRole(selectedRole);
      setResume(data);
      setMessage('Target role updated.');
    } catch (error) {
      setMessage(error.response?.data?.detail || 'Could not update target role.');
    }
  }

  return (
    <AppShell
      title="Resume Lab"
      subtitle="Upload a PDF or DOCX resume, extract structured sections, and anchor the rest of the platform to a real target role."
    >
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <SectionCard title="Upload resume" subtitle="Secure file handling with PDF and DOCX support.">
          <label className="flex cursor-pointer items-center justify-center rounded-[2rem] border border-dashed border-white/20 bg-white/5 px-6 py-14 text-center text-slate-300 transition hover:border-rose-400 hover:bg-white/10">
            <input type="file" accept=".pdf,.docx" className="hidden" onChange={handleUpload} />
            <span>{uploading ? 'Uploading and analyzing...' : 'Choose resume file'}</span>
          </label>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Target role</p>
            <div className="mt-4 flex flex-col gap-3 md:flex-row">
              <select
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-rose-400"
                value={selectedRole}
                onChange={(event) => setSelectedRole(event.target.value)}
              >
                {ROLE_OPTIONS.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleRoleUpdate}
                className="rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Save role
              </button>
            </div>
          </div>

          {message ? <p className="mt-4 text-sm text-slate-300">{message}</p> : null}
        </SectionCard>

        <SectionCard title="Analysis results" subtitle="Parsed sections and detected skill inventory from the latest upload.">
          {resume ? (
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Detected skills</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {resume.extracted_skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {Object.entries(resume.sections).map(([section, entries]) => (
                  <div key={section} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{section}</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      {entries.length ? entries.map((entry) => <li key={entry}>{entry}</li>) : <li className="text-slate-500">No structured data detected.</li>}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-slate-400">Upload a resume to populate structured analysis here.</p>
          )}
        </SectionCard>
      </div>
    </AppShell>
  );
}
