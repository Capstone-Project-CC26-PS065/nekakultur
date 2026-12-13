import { apiFetch } from "../services/apiService";

const getQuiz = async () => {
  const data = await apiFetch("/api/quiz?level=beginner");
  console.log(data);
};

const updateProgress = async () => {
  await apiFetch("/api/progress", "POST", { score: 80 });
};
