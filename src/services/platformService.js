import api from './api';

export async function uploadResume(file) {
  const formData = new FormData();
  formData.append('file', file);
  const { data } = await api.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function fetchLatestResume() {
  const { data } = await api.get('/resume/analyze');
  return data;
}

export async function updateTargetRole(target_role) {
  const { data } = await api.patch('/resume/target-role', { target_role });
  return data;
}

export async function fetchSkillGap(role, current_skills) {
  const { data } = await api.post('/skills/gap-analysis', { role, current_skills });
  return data;
}

export async function fetchCareerRecommendations(skills, interests) {
  const { data } = await api.post('/career/recommendation', { skills, interests });
  return data;
}

export async function startInterview(role) {
  const { data } = await api.post('/interview/start', { role });
  return data;
}

export async function submitInterviewAnswer(session_id, question_id, answer) {
  const { data } = await api.post('/interview/submit-answer', { session_id, question_id, answer });
  return data;
}

export async function fetchLearningRecommendations(role, current_skills) {
  const { data } = await api.post('/learning/recommendations', { role, current_skills });
  return data;
}
