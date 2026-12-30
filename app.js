const starterQuizzes = [
  { id: "q1", title: "The amazing human brain", subject: "Science", difficulty: "Medium", author: "Maya Chen", initials: "MC", plays: 248, description: "Explore the little-known facts behind your most powerful organ.", questions: [{ prompt: "Which part of the brain is primarily responsible for balance and coordination?", options: ["Cerebrum", "Cerebellum", "Brain stem", "Hypothalamus"], answer: 1 }, { prompt: "What is the brain's main source of energy?", options: ["Protein", "Fat", "Glucose", "Oxygen"], answer: 2 }, { prompt: "About how many neurons are in the human brain?", options: ["86 billion", "8.6 million", "860 million", "8.6 trillion"], answer: 0 }] },
  { id: "q2", title: "A trip through ancient Egypt", subject: "History", difficulty: "Easy", author: "Oliver Park", initials: "OP", plays: 192, description: "Pharaohs, pyramids, and the stories written in stone.", questions: [{ prompt: "What was the writing system used in ancient Egypt called?", options: ["Cuneiform", "Hieroglyphics", "Latin", "Sanskrit"], answer: 1 }, { prompt: "Which river was essential to ancient Egyptian civilization?", options: ["Amazon", "Tigris", "Nile", "Danube"], answer: 2 }, { prompt: "What is the name of the famous Great Sphinx's body?", options: ["Lion", "Eagle", "Horse", "Bull"], answer: 0 }] },
  { id: "q3", title: "Everyday English, made easy", subject: "Language", difficulty: "Easy", author: "Sam Rivera", initials: "SR", plays: 176, description: "Quick grammar wins for clearer, more confident writing.", questions: [{ prompt: "Which word is a synonym for 'curious'?", options: ["Indifferent", "Inquisitive", "Certain", "Sleepy"], answer: 1 }, { prompt: "Which sentence uses 'their' correctly?", options: ["Their going home.", "Their is a book.", "I like their idea.", "Put it over their."], answer: 2 }, { prompt: "What is the past tense of 'teach'?", options: ["Taught", "Teached", "Teaching", "Teach"], answer: 0 }] },
  { id: "q4", title: "Math that makes sense", subject: "Math", difficulty: "Hard", author: "Noah Patel", initials: "NP", plays: 132, description: "Put your number sense to work with this fun challenge.", questions: [{ prompt: "What is 15% of 200?", options: ["15", "20", "30", "35"], answer: 2 }, { prompt: "What is the square root of 144?", options: ["10", "12", "14", "16"], answer: 1 }, { prompt: "If 3x = 27, what is x?", options: ["6", "8", "9", "12"], answer: 2 }] },
  { id: "q5", title: "Wild world: animal adaptations", subject: "Nature", difficulty: "Medium", author: "Amara Okafor", initials: "AO", plays: 98, description: "Discover the clever ways animals thrive in the wild.", questions: [{ prompt: "Why do polar bears have black skin beneath their fur?", options: ["It absorbs heat", "It helps them swim", "It repels water", "It hides them at night"], answer: 0 }, { prompt: "What do a group of flamingos do to find food?", options: ["Hunt in trees", "Filter-feed in water", "Dig underground", "Catch insects in flight"], answer: 1 }, { prompt: "Which animal can regenerate a lost limb?", options: ["Koala", "Starfish", "Penguin", "Giraffe"], answer: 1 }] },
  { id: "q6", title: "Stories that shaped us", subject: "Literature", difficulty: "Hard", author: "Ivy Brooks", initials: "IB", plays: 87, description: "A quick tour of timeless tales and the people who wrote them.", questions: [{ prompt: "Who wrote 'Pride and Prejudice'?", options: ["Mary Shelley", "Jane Austen", "Emily Brontë", "Virginia Woolf"], answer: 1 }, { prompt: "What is a story's central message called?", options: ["The setting", "The theme", "The climax", "The genre"], answer: 1 }, { prompt: "Which is a Shakespearean tragedy?", options: ["Twelfth Night", "A Midsummer Night's Dream", "Hamlet", "The Tempest"], answer: 2 }] }
];

const storageKey = "edushare-state-v1";
const readState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return {
      quizzes: Array.isArray(saved.quizzes) ? saved.quizzes : [],
      points: Number.isFinite(saved.points) ? saved.points : 0,
      played: Array.isArray(saved.played) ? saved.played : [],
      saved: Array.isArray(saved.saved) ? saved.saved : []
    };
  } catch (error) {
    console.error("Could not load saved Edushare data.", error);
    return { quizzes: [], points: 0, played: [], saved: [] };
  }
};
let state = readState();
let activePage = "home";
let libraryFilter = "All quizzes";
let searchQuery = "";
let toastTimeout;

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (error) {
    console.error("Could not save Edushare data.", error);
    showToast("Your browser couldn't save this change.");
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function allQuizzes() { return [...state.quizzes, ...starterQuizzes]; }
function getQuiz(id) { return allQuizzes().find(quiz => quiz.id === id); }
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2500);
}
function difficultyClass(difficulty) { return difficulty.toLowerCase(); }
function coverClass(subject) {
  const key = subject.toLowerCase();
  return `cover-${["science", "history", "language", "math", "nature", "literature"].includes(key) ? key : "science"}`;
}
function renderCard(quiz) {
  const isSaved = state.saved.includes(quiz.id);
  const isOwn = quiz.author === "You";
  return `<article class="quiz-card">
    <div class="quiz-cover ${coverClass(quiz.subject)}"><span class="cover-label">${escapeHTML(quiz.subject)}</span><span class="cover-mark">${escapeHTML(quiz.subject.slice(0, 1))}</span></div>
    <div class="card-top"><span class="subject-label">${escapeHTML(quiz.subject)}</span><span class="difficulty ${difficultyClass(quiz.difficulty)}">${escapeHTML(quiz.difficulty)}</span></div>
    <h3>${escapeHTML(quiz.title)}</h3><p class="quiz-description">${escapeHTML(quiz.description || "A quick quiz made for curious minds.")}</p>
    <div class="card-footer"><div class="creator"><span class="avatar" style="background:${isOwn ? "#e8a878" : "#739387"}">${escapeHTML(quiz.initials || "Y")}</span><span>${escapeHTML(quiz.author)}</span></div><div class="card-meta"><span>◷ ${quiz.questions.length} questions</span><span>♧ ${quiz.plays || 0}</span></div></div>
    <div class="card-actions"><button class="play-card" data-play="${escapeHTML(quiz.id)}">${isOwn ? "Play your quiz" : "Play quiz"} <span>→</span></button><button class="save-button ${isSaved ? "saved" : ""}" data-save="${escapeHTML(quiz.id)}" aria-label="${isSaved ? "Remove saved quiz" : "Save quiz"}">${isSaved ? "♥" : "♡"}</button></div>
  </article>`;
}
function renderHome() {
  const quizzes = allQuizzes().slice(0, 3);
  const now = new Date();
  const dateLabel = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(now).toUpperCase();
  const greeting = now.getHours() < 12 ? "Good morning" : now.getHours() < 18 ? "Good afternoon" : "Good evening";
  return `<section class="welcome-row"><div class="welcome-copy"><div class="eyebrow">${dateLabel}</div><h1>${greeting}, learner <span>✦</span></h1><p>A little learning today goes a long way. What will you discover?</p></div><div class="streak-pill"><span>✦</span> <span><b>One quiz at a time</b> · keep learning</span></div></section>
    <section class="hero-card"><div class="hero-copy"><div class="eyebrow">YOUR NEXT LITTLE WIN</div><h2>Small quizzes. Big “aha!” moments.</h2><p>Find a fresh perspective, test what you know, and learn something new every day.</p><button class="hero-cta" data-page="library">Find your next quiz <span>→</span></button></div><div class="hero-art" aria-hidden="true"><div class="art-sun"></div><span class="art-spark spark-one">✦</span><span class="art-spark spark-two">✳</span><div class="art-book book-back"></div><div class="art-book book-front"></div></div></section>
    <section class="stats-row"><div class="stat-card"><span class="stat-icon mint">▤</span><div><div class="stat-number">${state.played.length}</div><div class="stat-label">Quizzes completed</div></div></div><div class="stat-card"><span class="stat-icon gold">✧</span><div><div class="stat-number">${state.points.toLocaleString()}</div><div class="stat-label">Points earned</div></div></div><div class="stat-card"><span class="stat-icon blue">✎</span><div><div class="stat-number">${state.quizzes.length}</div><div class="stat-label">Quizzes created</div></div></div></section>
    <section><div class="section-heading"><h2>Picked for curious minds</h2><button class="subtle-link" data-page="library">Explore all quizzes →</button></div><div class="quiz-grid">${quizzes.map(renderCard).join("")}</div></section>`;
}
function renderLibrary() {
  let quizzes = allQuizzes();
  if (libraryFilter === "My work") quizzes = quizzes.filter(quiz => quiz.author === "You");
  if (libraryFilter === "Saved") quizzes = quizzes.filter(quiz => state.saved.includes(quiz.id));
  const query = searchQuery.trim().toLowerCase();
  if (query) quizzes = quizzes.filter(quiz => `${quiz.title} ${quiz.subject} ${quiz.author} ${quiz.description || ""}`.toLowerCase().includes(query));
  const tabs = ["All quizzes", "My work", "Saved"];
  return `<section class="page-title-row"><div><div class="eyebrow">A WORLD OF IDEAS</div><h1>Quiz library</h1><p>Explore community-made quizzes or revisit your own creations.</p></div><button class="button button-primary button-small" id="create-inline">＋ Create a quiz</button></section>
    <div class="library-tools"><label class="search-box"><span>⌕</span><input type="search" id="quiz-search" placeholder="Search subjects, topics, creators..." value="${escapeHTML(searchQuery)}" aria-label="Search quizzes"></label><div class="filter-tabs">${tabs.map(tab => `<button class="filter-tab ${libraryFilter === tab ? "active" : ""}" data-filter="${tab}">${tab}</button>`).join("")}</div></div>
    ${quizzes.length ? `<div class="quiz-grid">${quizzes.map(renderCard).join("")}</div>` : `<div class="empty-state"><strong>${libraryFilter === "My work" ? "Your library starts here" : "No quizzes found"}</strong>${libraryFilter === "My work" ? "Create a quiz and share what you know with the community." : "Try a different search, or save a quiz to find it here."}<br>${libraryFilter === "My work" ? '<button class="button button-primary button-small" id="empty-create">＋ Create a quiz</button>' : ""}</div>`}`;
}
function renderPage() {
  document.querySelector("#page-crumb").textContent = activePage === "home" ? "Home" : activePage === "library" ? "Quiz library" : "My work";
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.page === activePage || (activePage === "my-work" && button.dataset.page === "my-work")));
  document.querySelector("#library-count").textContent = allQuizzes().length;
  document.querySelector("#page-content").innerHTML = activePage === "home" ? renderHome() : renderLibrary();
}
function openModal(content, className = "") {
  const root = document.querySelector("#modal-root");
  root.innerHTML = `<div class="quiz-modal-backdrop" data-backdrop><section class="modal ${className}" role="dialog" aria-modal="true">${content}</section></div>`;
  root.querySelector(".close-modal")?.focus();
}
function closeModal() { document.querySelector("#modal-root").innerHTML = ""; }
function questionBlock(index) {
  return `<div class="question-block" data-question-block><button type="button" class="question-remove" data-remove-question aria-label="Remove question">×</button><div class="form-field"><label>Question ${index + 1}</label><input required name="prompt" placeholder="What would you like to ask?" maxlength="180"></div><div class="question-options"><div class="form-field"><label>Answer option A</label><input required name="option" maxlength="100" placeholder="First option"></div><div class="form-field"><label>Answer option B</label><input required name="option" maxlength="100" placeholder="Second option"></div><div class="form-field"><label>Answer option C</label><input required name="option" maxlength="100" placeholder="Third option"></div><div class="form-field"><label>Answer option D</label><input required name="option" maxlength="100" placeholder="Fourth option"></div></div><div class="form-field"><label>Correct answer</label><select name="answer" required><option value="0">A — first option</option><option value="1">B — second option</option><option value="2">C — third option</option><option value="3">D — fourth option</option></select></div></div>`;
}
function openCreateModal() {
  openModal(`<div class="modal-header"><div><div class="eyebrow">SHARE WHAT YOU KNOW</div><h2>Create a quiz</h2><p>Make something fun, useful, and worth sharing.</p></div><button class="close-modal" aria-label="Close">×</button></div>
    <form id="create-form"><div class="form-field"><label for="quiz-title">Quiz title</label><input id="quiz-title" name="title" required maxlength="70" placeholder="e.g. The science of sleep"></div>
    <div class="form-row"><div class="form-field"><label for="quiz-subject">Subject</label><select id="quiz-subject" name="subject"><option>Science</option><option>History</option><option>Language</option><option>Math</option><option>Nature</option><option>Literature</option><option>Art</option><option>Technology</option><option>Other</option></select></div><div class="form-field"><label for="quiz-difficulty">Difficulty</label><select id="quiz-difficulty" name="difficulty"><option>Easy</option><option selected>Medium</option><option>Hard</option></select></div></div>
    <div class="form-field"><label for="quiz-description">A short description <span style="font-weight:400;color:#96a09c">(optional)</span></label><textarea id="quiz-description" name="description" maxlength="180" placeholder="What will learners discover?"></textarea></div>
    <div class="question-builder"><div class="question-builder-title"><span>Questions</span><button type="button" class="add-question" id="add-question">＋ Add question</button></div><div id="question-list">${questionBlock(0)}</div></div>
    <div class="modal-footer"><button type="button" class="button button-secondary close-modal">Cancel</button><button type="submit" class="button button-primary">Publish quiz <span>→</span></button></div></form>`);
}
let playSession = null;
function startQuiz(id) {
  const quiz = getQuiz(id);
  if (!quiz || !quiz.questions.length) { showToast("This quiz doesn't have any questions yet."); return; }
  playSession = { quiz, index: 0, score: 0, timerStart: Date.now(), answered: false, timer: null };
  renderQuestion();
}
function renderQuestion() {
  const session = playSession;
  if (!session) return;
  if (session.index >= session.quiz.questions.length) return showResults();
  clearInterval(session.timer);
  session.answered = false;
  session.timerStart = Date.now();
  const question = session.quiz.questions[session.index];
  openModal(`<div class="modal-header"><div><div class="eyebrow">${escapeHTML(session.quiz.subject)} · ${escapeHTML(session.quiz.difficulty)}</div><h2>${escapeHTML(session.quiz.title)}</h2></div><button class="close-modal" aria-label="Exit quiz">×</button></div>
    <div class="play-topline"><span>QUESTION ${session.index + 1} OF ${session.quiz.questions.length}</span><span class="play-timer" id="play-timer">10.0s · up to 1,000 points</span></div><div class="progress-track"><div class="progress-fill" style="width:${(session.index / session.quiz.questions.length) * 100}%"></div></div>
    <h3 class="play-question">${escapeHTML(question.prompt)}</h3><div class="answer-list">${question.options.map((option, index) => `<button class="answer-option" data-answer="${index}"><b>${String.fromCharCode(65 + index)}.</b> &nbsp;${escapeHTML(option)}</button>`).join("")}</div><div class="play-feedback" id="play-feedback" aria-live="polite"></div>`);
  session.timer = setInterval(() => {
    const elapsed = (Date.now() - session.timerStart) / 1000;
    const remaining = Math.max(0, 10 - elapsed);
    const timer = document.querySelector("#play-timer");
    if (timer) timer.textContent = `${remaining.toFixed(1)}s · up to 1,000 points`;
  }, 100);
}
function answerQuestion(selected) {
  const session = playSession;
  if (!session || session.answered) return;
  session.answered = true;
  clearInterval(session.timer);
  const question = session.quiz.questions[session.index];
  const correct = selected === question.answer;
  const elapsed = (Date.now() - session.timerStart) / 1000;
  const earned = correct ? Math.round(500 + 500 * Math.max(0, 1 - elapsed / 10)) : 0;
  if (correct) session.score += earned;
  document.querySelectorAll(".answer-option").forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
    else if (index === selected) button.classList.add("incorrect");
  });
  const feedback = document.querySelector("#play-feedback");
  feedback.textContent = correct ? `Correct! +${earned} points. Faster answers earn more.` : "Not quite — no points this time. The right answer is highlighted.";
  const nextButton = document.createElement("button");
  nextButton.className = "button button-primary";
  nextButton.style.cssText = "float:right;padding:8px 12px;font-size:10px";
  nextButton.textContent = session.index + 1 === session.quiz.questions.length ? "See results →" : "Next question →";
  nextButton.addEventListener("click", () => { session.index += 1; renderQuestion(); });
  feedback.append(nextButton);
}
function showResults() {
  clearInterval(playSession.timer);
  state.points += playSession.score;
  if (!state.played.includes(playSession.quiz.id)) state.played.push(playSession.quiz.id);
  const quiz = state.quizzes.find(item => item.id === playSession.quiz.id);
  if (quiz) quiz.plays = (quiz.plays || 0) + 1;
  persist();
  renderPage();
  const score = playSession.score;
  const quizTitle = playSession.quiz.title;
  playSession = null;
  openModal(`<div class="modal-header"><div><div class="eyebrow">QUIZ COMPLETE</div></div><button class="close-modal" aria-label="Close">×</button></div><div class="result-panel"><div class="result-medal">${score ? "✦" : "♡"}</div><h2>${score ? "Look at you, learning!" : "Every try teaches you something."}</h2><p>${escapeHTML(quizTitle)} · ${score ? "Your quick thinking paid off." : "No correct answers this time, but now you know more than before."}</p><div class="result-score">+${score.toLocaleString()}</div><div class="result-label">points earned this round</div><div class="modal-footer" style="justify-content:center;border:0"><button class="button button-primary" id="results-done">Back to learning</button></div></div>`);
  document.querySelector("#results-done").addEventListener("click", closeModal);
}
document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) { event.preventDefault(); activePage = pageButton.dataset.page; libraryFilter = activePage === "my-work" ? "My work" : "All quizzes"; searchQuery = ""; renderPage(); return; }
  if (event.target.closest("#create-button, #create-inline, #empty-create")) { openCreateModal(); return; }
  const filter = event.target.closest("[data-filter]");
  if (filter) { libraryFilter = filter.dataset.filter; activePage = "library"; renderPage(); return; }
  const play = event.target.closest("[data-play]");
  if (play) { startQuiz(play.dataset.play); return; }
  const save = event.target.closest("[data-save]");
  if (save) {
    const id = save.dataset.save;
    state.saved = state.saved.includes(id) ? state.saved.filter(item => item !== id) : [...state.saved, id];
    persist(); renderPage(); showToast(state.saved.includes(id) ? "Quiz saved to your library." : "Quiz removed from saved.");
    return;
  }
  const answer = event.target.closest("[data-answer]");
  if (answer) { answerQuestion(Number(answer.dataset.answer)); return; }
  if (event.target.closest(".close-modal") || event.target.matches("[data-backdrop]")) { clearInterval(playSession?.timer); playSession = null; closeModal(); return; }
  if (event.target.closest("#add-question")) { document.querySelector("#question-list").insertAdjacentHTML("beforeend", questionBlock(document.querySelectorAll("[data-question-block]").length)); return; }
  if (event.target.closest("[data-remove-question]")) {
    const blocks = document.querySelectorAll("[data-question-block]");
    if (blocks.length > 1) {
      event.target.closest("[data-question-block]").remove();
      document.querySelectorAll("[data-question-block]").forEach((block, index) => {
        block.querySelector(".form-field label").textContent = `Question ${index + 1}`;
      });
    }
    else showToast("A quiz needs at least one question.");
  }
});
document.addEventListener("input", event => {
  if (event.target.id === "quiz-search") { const position = event.target.selectionStart; searchQuery = event.target.value; renderPage(); const input = document.querySelector("#quiz-search"); input.focus(); input.setSelectionRange(position, position); }
});
document.addEventListener("submit", event => {
  if (event.target.id !== "create-form") return;
  event.preventDefault();
  const form = event.target;
  const blocks = [...form.querySelectorAll("[data-question-block]")];
  const questions = blocks.map(block => {
    const options = [...block.querySelectorAll('input[name="option"]')].map(input => input.value.trim());
    return { prompt: block.querySelector('[name="prompt"]').value.trim(), options, answer: Number(block.querySelector('[name="answer"]').value) };
  });
  if (questions.some(question => !question.prompt || question.options.some(option => !option))) { showToast("Add a question and all four answer choices."); return; }
  const title = form.elements.title.value.trim();
  const quiz = { id: `custom-${Date.now()}`, title, subject: form.elements.subject.value, difficulty: form.elements.difficulty.value, author: "You", initials: "Y", plays: 0, description: form.elements.description.value.trim(), questions };
  state.quizzes.unshift(quiz);
  persist();
  closeModal();
  activePage = "library";
  libraryFilter = "My work";
  renderPage();
  showToast("Your quiz is published and ready to play!");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && document.querySelector("#modal-root").innerHTML) { clearInterval(playSession?.timer); playSession = null; closeModal(); }
});
renderPage();
