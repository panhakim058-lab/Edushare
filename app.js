const starterQuizzes = [
  { id: "q1", title: "The amazing human brain", subject: "Science", difficulty: "Medium", author: "Maya Chen", initials: "MC", plays: 248, description: "Explore the little-known facts behind your most powerful organ.", questions: [{ prompt: "Which part of the brain is primarily responsible for balance and coordination?", options: ["Cerebrum", "Cerebellum", "Brain stem", "Hypothalamus"], answer: 1 }, { prompt: "What is the brain's main source of energy?", options: ["Protein", "Fat", "Glucose", "Oxygen"], answer: 2 }, { prompt: "About how many neurons are in the human brain?", options: ["86 billion", "8.6 million", "860 million", "8.6 trillion"], answer: 0 }] },
  { id: "q2", title: "A trip through ancient Egypt", subject: "History", difficulty: "Easy", author: "Oliver Park", initials: "OP", plays: 192, description: "Pharaohs, pyramids, and the stories written in stone.", questions: [{ prompt: "What was the writing system used in ancient Egypt called?", options: ["Cuneiform", "Hieroglyphics", "Latin", "Sanskrit"], answer: 1 }, { prompt: "Which river was essential to ancient Egyptian civilization?", options: ["Amazon", "Tigris", "Nile", "Danube"], answer: 2 }, { prompt: "What is the name of the famous Great Sphinx's body?", options: ["Lion", "Eagle", "Horse", "Bull"], answer: 0 }] },
  { id: "q3", title: "Everyday English, made easy", subject: "Language", difficulty: "Easy", author: "Sam Rivera", initials: "SR", plays: 176, description: "Quick grammar wins for clearer, more confident writing.", questions: [{ prompt: "Which word is a synonym for 'curious'?", options: ["Indifferent", "Inquisitive", "Certain", "Sleepy"], answer: 1 }, { prompt: "Which sentence uses 'their' correctly?", options: ["Their going home.", "Their is a book.", "I like their idea.", "Put it over their."], answer: 2 }, { prompt: "What is the past tense of 'teach'?", options: ["Taught", "Teached", "Teaching", "Teach"], answer: 0 }] },
  { id: "q4", title: "Math that makes sense", subject: "Math", difficulty: "Hard", author: "Noah Patel", initials: "NP", plays: 132, description: "Put your number sense to work with this fun challenge.", questions: [{ prompt: "What is 15% of 200?", options: ["15", "20", "30", "35"], answer: 2 }, { prompt: "What is the square root of 144?", options: ["10", "12", "14", "16"], answer: 1 }, { prompt: "If 3x = 27, what is x?", options: ["6", "8", "9", "12"], answer: 2 }] },
  { id: "q5", title: "Wild world: animal adaptations", subject: "Nature", difficulty: "Medium", author: "Amara Okafor", initials: "AO", plays: 98, description: "Discover the clever ways animals thrive in the wild.", questions: [{ prompt: "Why do polar bears have black skin beneath their fur?", options: ["It absorbs heat", "It helps them swim", "It repels water", "It hides them at night"], answer: 0 }, { prompt: "What do a group of flamingos do to find food?", options: ["Hunt in trees", "Filter-feed in water", "Dig underground", "Catch insects in flight"], answer: 1 }, { prompt: "Which animal can regenerate a lost limb?", options: ["Koala", "Starfish", "Penguin", "Giraffe"], answer: 1 }] },
  { id: "q6", title: "Stories that shaped us", subject: "Literature", difficulty: "Hard", author: "Ivy Brooks", initials: "IB", plays: 87, description: "A quick tour of timeless tales and the people who wrote them.", questions: [{ prompt: "Who wrote 'Pride and Prejudice'?", options: ["Mary Shelley", "Jane Austen", "Emily Brontë", "Virginia Woolf"], answer: 1 }, { prompt: "What is a story's central message called?", options: ["The setting", "The theme", "The climax", "The genre"], answer: 1 }, { prompt: "Which is a Shakespearean tragedy?", options: ["Twelfth Night", "A Midsummer Night's Dream", "Hamlet", "The Tempest"], answer: 2 }] }
];

const starterStories = [
  { id: "story-1", title: "The tiny habit that made fractions click", subject: "Math", author: "Maya Chen", initials: "MC", content: "I used to think fractions were just numbers stacked on top of each other. Then my teacher asked us to split a paper circle into equal slices and label each piece. Seeing that 3/4 was literally three of four equal pieces made everything click. If fractions feel confusing, try drawing them out — your brain loves a picture.", date: "Today" },
  { id: "story-2", title: "A museum visit that changed my mind", subject: "History", author: "Oliver Park", initials: "OP", content: "I thought history was just memorizing dates until I visited a local museum. A small, worn letter from a kid my age made the past feel real. Now I try to imagine the people behind every event I study. It turns a list of facts into a story worth remembering.", date: "Yesterday" },
  { id: "story-3", title: "My backyard is a science lab", subject: "Nature", author: "Amara Okafor", initials: "AO", content: "I started keeping a tiny nature journal after noticing how many different birds visit our garden. I sketch what I see, write down the weather, and look up one new thing each day. Learning about ecosystems feels much more fun when I can spot them right outside my window.", date: "2 days ago" },
  { id: "story-4", title: "How I got over being afraid to read aloud", subject: "Language", author: "Sam Rivera", initials: "SR", content: "Reading aloud used to make me nervous, so I started practicing one paragraph at a time with my dog as my audience. I got more comfortable hearing my own voice and learned that a pause can make a sentence stronger. Small practice really does add up.", date: "This week" }
];

const storageKey = "edushare-state-v1";
const readState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return {
      quizzes: Array.isArray(saved.quizzes) ? saved.quizzes : [],
      stories: Array.isArray(saved.stories) ? saved.stories : [],
      points: Number.isFinite(saved.points) ? saved.points : 0,
      played: Array.isArray(saved.played) ? saved.played : [],
      saved: Array.isArray(saved.saved) ? saved.saved : []
    };
  } catch (error) {
    console.error("Could not load saved Edushare data.", error);
    return { quizzes: [], stories: [], points: 0, played: [], saved: [] };
  }
};
let state = readState();
let activePage = "home";
let libraryFilter = "All quizzes";
let storiesFilter = "All stories";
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
function safeQuizImage(image) {
  return typeof image === "string" && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(image) ? image : "";
}
async function optimizeQuizImage(file) {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
  if (file.size > 8 * 1024 * 1024) throw new Error("Choose an image smaller than 8 MB.");
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 720 / bitmap.width, 480 / bitmap.height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not prepare this image.");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.78, 0.66, 0.54, 0.42, 0.3]) {
      const image = canvas.toDataURL("image/jpeg", quality);
      if (image.length <= 22000) return image;
    }
    throw new Error("This image is too detailed to fit in a shareable quiz. Try a smaller image.");
  } finally {
    bitmap.close();
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function allQuizzes() { return [...state.quizzes, ...starterQuizzes]; }
function allStories() { return [...state.stories, ...starterStories]; }
function getQuiz(id) { return allQuizzes().find(quiz => quiz.id === id); }
function encodeQuiz(quiz) {
  const bytes = new TextEncoder().encode(JSON.stringify(quiz));
  let binary = "";
  bytes.forEach(byte => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function decodeQuiz(encoded) {
  if (!encoded || encoded.length > 80000) throw new Error("This quiz link is too large or invalid.");
  const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - base64.length % 4) % 4));
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  const quiz = JSON.parse(new TextDecoder().decode(bytes));
  const validTypes = ["multiple-choice", "true-false", "multi-select", "short-answer"];
  const validQuestion = question => {
    if (!question || typeof question.prompt !== "string" || !question.prompt.trim() || question.prompt.length > 180) return false;
    if (question.image && (typeof question.image !== "string" || question.image.length > 22000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(question.image))) return false;
    const type = question.type || "multiple-choice";
    if (!validTypes.includes(type)) return false;
    if (type === "true-false") return question.answer === 0 || question.answer === 1;
    if (type === "short-answer") return typeof question.answerText === "string" && question.answerText.trim().length > 0 && question.answerText.length <= 100;
    if (!Array.isArray(question.options) || question.options.length < 2 || question.options.length > 8 || question.options.some(option => typeof option !== "string" || !option.trim() || option.length > 100)) return false;
    if (type === "multi-select") return Array.isArray(question.answer) && question.answer.length > 0 &&
      new Set(question.answer).size === question.answer.length &&
      question.answer.every(answer => Number.isInteger(answer) && answer >= 0 && answer < question.options.length);
    return Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length;
  };
  if (!quiz || typeof quiz.title !== "string" || !quiz.title.trim() || quiz.title.length > 70 ||
      typeof quiz.subject !== "string" || quiz.subject.length > 40 ||
      !["Easy", "Medium", "Hard"].includes(quiz.difficulty) ||
      !Array.isArray(quiz.questions) || quiz.questions.length < 1 || quiz.questions.length > 100 ||
      !quiz.questions.every(validQuestion)) {
    throw new Error("This shared quiz link doesn't contain a valid quiz.");
  }
  return {
    id: `shared-${String(quiz.id || "quiz").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80)}`,
    title: quiz.title.trim(),
    subject: quiz.subject,
    difficulty: quiz.difficulty,
    author: typeof quiz.author === "string" && quiz.author.trim() ? quiz.author.slice(0, 50) : "A learner",
    initials: typeof quiz.initials === "string" ? quiz.initials.slice(0, 3) : "L",
    plays: 0,
    description: typeof quiz.description === "string" ? quiz.description.slice(0, 180) : "",
    questions: quiz.questions.map(question => ({ ...question, type: question.type || "multiple-choice" }))
  };
}
function removeShareHash() {
  history.replaceState(null, "", `${location.pathname}${location.search}`);
}
function openSharedQuiz(quiz) {
  openModal(`<div class="modal-header"><div><div class="eyebrow">A QUIZ WAS SHARED WITH YOU</div><h2>${escapeHTML(quiz.title)}</h2><p>By ${escapeHTML(quiz.author)} · ${escapeHTML(quiz.subject)} · ${quiz.questions.length} questions</p></div><button class="close-modal" aria-label="Close">×</button></div><div class="card-top" style="justify-content:flex-start"><span class="difficulty ${difficultyClass(quiz.difficulty)}">${escapeHTML(quiz.difficulty)}</span></div><p class="shared-quiz-copy">${escapeHTML(quiz.description || "Open this quiz and see what you know.")}</p><div class="modal-footer"><button class="button button-secondary close-modal">Maybe later</button><button class="button button-primary" id="play-shared-quiz">Play quiz →</button></div>`);
  document.querySelector("#play-shared-quiz").addEventListener("click", () => {
    closeModal();
    startQuiz(quiz.id);
  });
}
function importQuizFromShareLink() {
  const params = new URLSearchParams(location.hash.slice(1));
  const encoded = params.get("quiz");
  if (!encoded) return;
  removeShareHash();
  try {
    const quiz = decodeQuiz(encoded);
    const existingQuiz = state.quizzes.find(item => item.id === quiz.id);
    if (existingQuiz) Object.assign(existingQuiz, quiz);
    else state.quizzes.unshift(quiz);
    persist();
    activePage = "library";
    libraryFilter = "All quizzes";
    renderPage();
    openSharedQuiz(quiz);
  } catch (error) {
    console.error("Could not open shared Edushare quiz.", error);
    showToast(error instanceof Error ? error.message : "This shared quiz link is invalid.");
  }
}
async function shareQuiz(id) {
  const quiz = getQuiz(id);
  if (!quiz) { showToast("This quiz could not be found."); return; }
  let url;
  try {
    const encoded = encodeQuiz(quiz);
    if (encoded.length > 80000) {
      showToast("This quiz is too large to share as a link. Try sharing a shorter quiz.");
      return;
    }
    url = `${location.origin}${location.pathname}#quiz=${encoded}`;
  } catch (error) {
    console.error("Could not create Edushare quiz link.", error);
    showToast("Could not create a link for this quiz.");
    return;
  }
  const shareData = { title: `${quiz.title} · Edushare`, text: `Try this ${quiz.difficulty.toLowerCase()} ${quiz.subject} quiz on Edushare:`, url };
  if (typeof navigator.share === "function") {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
      console.error("The device share sheet failed; trying clipboard instead.", error);
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast("Quiz link copied. Paste it into any app to share!");
  } catch (error) {
    console.error("Could not copy Edushare quiz link.", error);
    openModal(`<div class="modal-header"><div><div class="eyebrow">SHARE THIS QUIZ</div><h2>${escapeHTML(quiz.title)}</h2><p>Copy this link and paste it into a message or any app.</p></div><button class="close-modal" aria-label="Close">×</button></div><div class="form-field"><label for="share-url">Quiz link</label><input id="share-url" readonly value="${escapeHTML(url)}"></div><div class="modal-footer"><button class="button button-secondary close-modal">Close</button><button class="button button-primary" id="select-share-url">Select link</button></div>`);
    const input = document.querySelector("#share-url");
    input.focus();
    input.select();
    document.querySelector("#select-share-url").addEventListener("click", () => { input.focus(); input.select(); showToast("Link selected. Copy it to share!"); });
  }
}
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
    <div class="quiz-cover ${coverClass(quiz.subject)}">
      <span class="cover-label">${escapeHTML(quiz.subject)}</span>
      <span class="cover-mark">${escapeHTML(quiz.subject.slice(0, 1))}</span>
    </div>
    <div class="card-top">
      <span class="subject-label">${escapeHTML(quiz.subject)}</span>
      <span class="difficulty">${escapeHTML(quiz.difficulty)}</span>
    </div>
    <h3>${escapeHTML(quiz.title)}</h3>
    <p>${escapeHTML(quiz.description || "")}</p>
    <div class="card-actions">
      <button class="play-card" data-play="${escapeHTML(quiz.id)}">Play quiz →</button>
      ${isOwn ? `<button class="button button-secondary" data-edit-quiz="${escapeHTML(quiz.id)}">✏️ Edit</button>` : ""}
      <button class="share-button" data-share="${escapeHTML(quiz.id)}">↗</button>
      <button class="save-button" data-save="${escapeHTML(quiz.id)}">${isSaved ? "♥" : "♡"}</button>
    </div>
  </article>`;
}
function renderHome() {
  const quizzes = allQuizzes().slice(0, 3);
  const story = allStories()[0];
  const now = new Date();
  const dateLabel = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(now).toUpperCase();
  const greeting = now.getHours() < 12 ? "Good morning" : now.getHours() < 18 ? "Good afternoon" : "Good evening";
  return `<section class="welcome-row"><div class="welcome-copy"><div class="eyebrow">${dateLabel}</div><h1>${greeting}, learner <span>✦</span></h1><p>Ready for a quick brain boost? Pick a quiz and play your way to a new “aha!”</p></div><div class="streak-pill"><span>✦</span> <span><b>One quiz at a time</b> · keep learning</span></div></section>
    <section class="hero-card"><div class="hero-copy"><div class="eyebrow">YOUR NEXT LITTLE WIN</div><h2>Pick a quiz. Trust your gut. Get your game on.</h2><p>Quick questions, satisfying points, and new things to know. Ready, set, learn!</p><button class="hero-cta" data-page="library">Let’s play <span>→</span></button></div><div class="hero-art" aria-hidden="true"><div class="art-sun"></div><span class="art-spark spark-one">✦</span><span class="art-spark spark-two">✳</span><div class="art-book book-back"></div><div class="art-book book-front"></div></div><div class="hero-sticker hero-sticker-one" aria-hidden="true">BRAIN<br>POWER</div><div class="hero-sticker hero-sticker-two" aria-hidden="true">✦</div></section>
    <section class="stats-row"><div class="stat-card"><span class="stat-icon mint">▤</span><div><div class="stat-number">${state.played.length}</div><div class="stat-label">Quizzes completed</div></div></div><div class="stat-card"><span class="stat-icon gold">✧</span><div><div class="stat-number">${state.points.toLocaleString()}</div><div class="stat-label">Points earned</div></div></div><div class="stat-card"><span class="stat-icon blue">✎</span><div><div class="stat-number">${state.quizzes.length}</div><div class="stat-label">Quizzes created</div></div></div></section>
    <section><div class="section-heading"><h2>Picked for curious minds</h2><button class="subtle-link" data-page="library">Explore all quizzes →</button></div><div class="quiz-grid">${quizzes.map(renderCard).join("")}</div></section>
    <section class="story-feature"><div><div class="eyebrow">FROM THE COMMUNITY</div><h2>Learning is full of little stories.</h2><p>Read how other curious minds found their “aha!” moment — or share one of your own.</p></div><button class="button button-primary button-small" data-page="stories">Read learner stories →</button><button class="featured-story-link" data-read-story="${escapeHTML(story.id)}"><span class="featured-story-icon">“</span><span><strong>${escapeHTML(story.title)}</strong><small>By ${escapeHTML(story.author)} · ${escapeHTML(story.subject)}</small></span><span class="story-arrow">→</span></button></section>`;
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
function renderStoryCard(story) {
  const own = story.author === "You";
  return `<article class="story-card"><div class="story-card-top"><span class="story-subject">${escapeHTML(story.subject)}</span><span class="story-date">${escapeHTML(story.date || "Shared recently")}</span></div><h2>${escapeHTML(story.title)}</h2><p>${escapeHTML(story.content)}</p><div class="story-card-footer"><div class="creator"><span class="avatar" style="background:${own ? "#e8a878" : "#739387"}">${escapeHTML(story.initials || "Y")}</span><span>${escapeHTML(story.author)}</span></div><button class="story-read-link" data-read-story="${escapeHTML(story.id)}">Read story <span>→</span></button></div></article>`;
}
function renderStories() {
  const stories = allStories().filter(story => storiesFilter !== "My stories" || story.author === "You");
  const tabs = ["All stories", "My stories"];
  return `<section class="page-title-row"><div><div class="eyebrow">REAL PEOPLE, REAL “AHA!” MOMENTS</div><h1>Learner stories</h1><p>Little discoveries, study tips, and moments worth sharing.</p></div><button class="button button-primary button-small" id="create-story">＋ Share your story</button></section>
    <div class="stories-intro"><span class="stories-intro-icon">✦</span><span>Everyone learns differently. A story from someone else might be the spark you need.</span></div>
    <div class="library-tools story-tools"><div class="filter-tabs">${tabs.map(tab => `<button class="filter-tab ${storiesFilter === tab ? "active" : ""}" data-story-filter="${tab}">${tab}</button>`).join("")}</div><span class="story-count">${stories.length} ${stories.length === 1 ? "story" : "stories"}</span></div>
    ${stories.length ? `<div class="stories-grid">${stories.map(renderStoryCard).join("")}</div>` : `<div class="empty-state"><strong>Your story starts here</strong>Share a learning moment, a study tip, or something that made you curious.<br><button class="button button-primary button-small" id="create-story-empty">＋ Share your story</button></div>`}`;
}
function renderPage() {
  document.querySelector("#page-crumb").textContent = activePage === "home" ? "Home" : activePage === "library" ? "Quiz library" : activePage === "stories" ? "Stories" : "My work";
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.page === activePage || (activePage === "my-work" && button.dataset.page === "my-work")));
  document.querySelector("#library-count").textContent = allQuizzes().length;
  document.querySelector("#page-content").innerHTML = activePage === "home" ? renderHome() : activePage === "stories" ? renderStories() : renderLibrary();
}
function openModal(content, className = "") {
  const root = document.querySelector("#modal-root");
  root.innerHTML = `<div class="quiz-modal-backdrop" data-backdrop><section class="modal ${className}" role="dialog" aria-modal="true">${content}</section></div>`;
  root.querySelector(".close-modal")?.focus();
}
function closeModal() { document.querySelector("#modal-root").innerHTML = ""; }
function answerFieldsMarkup(type) {
  if (type === "true-false") {
    return `<div class="form-field"><label>Correct answer</label><select name="answer"><option value="0">True</option><option value="1">False</option></select></div>`;
  }
  if (type === "short-answer") {
    return `<div class="form-field"><label>Accepted correct answer</label><input required name="answer-text" maxlength="100" placeholder="Type the answer learners should enter"></div>`;
  }
  const multi = type === "multi-select";
  const names = ["A", "B", "C", "D"];
  const placeholders = ["First option", "Second option", "Third option", "Fourth option"];
  const choices = names.map((name, index) => `<div class="form-field"><label>Answer option ${name}</label><input required name="option" maxlength="100" placeholder="${placeholders[index]}"></div>`).join("");
  const selector = multi
    ? `<fieldset class="correct-answers-field"><legend>Choose all correct answers</legend>${names.map((name, index) => `<label><input type="checkbox" name="correct-option" value="${index}"> ${name}</label>`).join("")}</fieldset>`
    : `<div class="form-field"><label>Correct answer</label><select name="answer"><option value="0">A — first option</option><option value="1">B — second option</option><option value="2">C — third option</option><option value="3">D — fourth option</option></select></div>`;
  return `<div class="question-options">${choices}</div>${selector}`;
}
function questionBlock(index, type = "multiple-choice") {
  return `<div class="question-block" data-question-block><button type="button" class="question-remove" data-remove-question aria-label="Remove question">×</button><div class="form-field"><label>Question ${index + 1}</label><input required name="prompt" placeholder="What would you like to ask?" maxlength="180"></div><div class="form-field"><label>Question style</label><select name="question-type" data-question-type><option value="multiple-choice" ${type === "multiple-choice" ? "selected" : ""}>Multiple choice</option><option value="true-false" ${type === "true-false" ? "selected" : ""}>True or false</option><option value="multi-select" ${type === "multi-select" ? "selected" : ""}>Select all that apply</option><option value="short-answer" ${type === "short-answer" ? "selected" : ""}>Short answer</option></select></div><div class="question-image-editor"><input type="file" data-question-image accept="image/png,image/jpeg,image/webp,image/gif" hidden><button type="button" class="image-upload-button" data-choose-image>▧ <span>Add question image</span></button><span class="image-upload-hint">Optional · JPEG, PNG, WebP or GIF · max 8 MB</span><div class="question-image-preview" data-image-preview hidden><img alt="Question image preview"><button type="button" data-remove-image>Remove image</button></div></div><div data-answer-fields>${answerFieldsMarkup(type)}</div></div>`;
}
function openCreateModal() {
  openModal(`<div class="modal-header"><div><div class="eyebrow">SHARE WHAT YOU KNOW</div><h2>Create a quiz</h2><p>Make something fun, useful, and worth sharing.</p></div><button class="close-modal" aria-label="Close">×</button></div>
    <form id="create-form"><div class="form-field"><label for="quiz-title">Quiz title</label><input id="quiz-title" name="title" required maxlength="70" placeholder="e.g. The science of sleep"></div>
    <div class="form-row"><div class="form-field"><label for="quiz-subject">Subject</label><select id="quiz-subject" name="subject"><option>Science</option><option>History</option><option>Language</option><option>Math</option><option>Nature</option><option>Literature</option><option>Art</option><option>Technology</option><option>Other</option></select></div><div class="form-field"><label for="quiz-difficulty">Difficulty</label><select id="quiz-difficulty" name="difficulty"><option>Easy</option><option selected>Medium</option><option>Hard</option></select></div></div>
    <div class="form-field"><label for="quiz-description">A short description <span style="font-weight:400;color:#96a09c">(optional)</span></label><textarea id="quiz-description" name="description" maxlength="180" placeholder="What will learners discover?"></textarea></div>
    <div class="question-builder"><div class="question-builder-title"><span>Questions</span><button type="button" class="add-question" id="add-question">＋ Add question</button></div><div id="question-list">${questionBlock(0)}</div></div>
    <div class="modal-footer"><button type="button" class="button button-secondary close-modal">Cancel</button><button type="submit" class="button button-primary">Publish quiz <span>→</span></button></div></form>`);
}

function editQuiz(quizId) {
  const quiz = state.quizzes.find(q => q.id === quizId);
  if (!quiz || quiz.author !== "You") return;

  openCreateModal();

  const form = document.querySelector("#create-form");
  if (!form) return;

  form.id = "edit-quiz-form";
  form.dataset.editQuizId = quiz.id;

  form.elements.title.value = quiz.title || "";
  form.elements.subject.value = quiz.subject || "Other";
  form.elements.difficulty.value = quiz.difficulty || "Beginner";
  form.elements.description.value = quiz.description || "";

  const submit = form.querySelector('button[type="submit"]');
  if (submit) submit.textContent = "Save changes";

  const list = form.querySelector("#question-list");
  list.innerHTML = "";

  (quiz.questions || []).forEach((question, index) => {
    const type = question.type || "multiple-choice";

    list.insertAdjacentHTML(
      "beforeend",
      questionBlock(index, type)
    );

    const block = list.lastElementChild;

    block.querySelector('[name="prompt"]').value =
      question.prompt || "";

    block.querySelector("[data-question-type]").value = type;

    block.querySelector("[data-answer-fields]").innerHTML =
      answerFieldsMarkup(type);

    if (type === "short-answer") {
      block.querySelector('[name="answer-text"]').value =
        question.answerText || "";

    } else if (type === "multi-select") {
      (question.options || []).forEach((option, i) => {
        const input =
          block.querySelectorAll('input[name="option"]')[i];
        if (input) input.value = option;
      });

      (question.answer || []).forEach(answerIndex => {
        const checkbox = block.querySelector(
          `input[name="correct-option"][value="${answerIndex}"]`
        );
        if (checkbox) checkbox.checked = true;
      });

    } else if (type === "true-false") {
      block.querySelector('[name="answer"]').value =
        String(question.answer ?? 0);

    } else {
      (question.options || []).forEach((option, i) => {
        const input =
          block.querySelectorAll('input[name="option"]')[i];
        if (input) input.value = option;
      });

      block.querySelector('[name="answer"]').value =
        String(question.answer ?? 0);
    }

    if (question.image) {
      block.dataset.imageData = question.image;

      const preview = block.querySelector("[data-image-preview]");
      preview.querySelector("img").src = question.image;
      preview.hidden = false;

      block.querySelector("[data-choose-image]").hidden = true;
    }
  });

  if (!quiz.questions?.length) {
    list.innerHTML = questionBlock(0);
  } 
function openCreateStoryModal() {
  openModal(`<div class="modal-header"><div><div class="eyebrow">YOUR MOMENT MATTERS</div><h2>Share a learner story</h2><p>Tell us about a discovery, a helpful tip, or a moment that made learning click.</p></div><button class="close-modal" aria-label="Close">×</button></div>
    <form id="create-story-form"><div class="form-field"><label for="story-title">Story title</label><input id="story-title" name="title" required maxlength="80" placeholder="Give your story a title"></div><div class="form-field"><label for="story-subject">Topic</label><select id="story-subject" name="subject"><option>Science</option><option>History</option><option>Language</option><option>Math</option><option>Nature</option><option>Literature</option><option>Art</option><option>Technology</option><option>Other</option></select></div><div class="form-field"><label for="story-content">Your story</label><textarea id="story-content" name="content" required minlength="20" maxlength="700" rows="6" placeholder="What happened? What did you learn?"></textarea><small class="story-form-hint">At least 20 characters. Stories you create are saved in this browser.</small></div><div class="modal-footer"><button type="button" class="button button-secondary close-modal">Cancel</button><button type="submit" class="button button-primary">Share story <span>→</span></button></div></form>`);
}
function openStory(storyId) {
  const story = allStories().find(item => item.id === storyId);
  if (!story) return;
  openModal(`<div class="modal-header"><div><div class="eyebrow">${escapeHTML(story.subject)} · ${escapeHTML(story.date || "Shared recently")}</div><h2>${escapeHTML(story.title)}</h2><p>By ${escapeHTML(story.author)}</p></div><button class="close-modal" aria-label="Close story">×</button></div><div class="story-reader">${escapeHTML(story.content)}</div><div class="modal-footer"><button class="button button-secondary close-modal">Back to stories</button></div>`, "story-reader-modal");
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
  const type = question.type || "multiple-choice";
  const options = type === "true-false" ? ["True", "False"] : question.options || [];
  const image = safeQuizImage(question.image);
  const answers = type === "short-answer"
    ? `<div class="short-answer-row"><input id="short-answer-input" maxlength="100" placeholder="Type your answer..." aria-label="Your answer"><button class="button button-primary" data-submit-short>Submit answer</button></div>`
    : type === "multi-select"
      ? `<div class="answer-list">${options.map((option, index) => `<label class="answer-option multi-answer-option"><input type="checkbox" data-multi-answer value="${index}"><span><b>${String.fromCharCode(65 + index)}.</b> &nbsp;${escapeHTML(option)}</span></label>`).join("")}</div><button class="button button-primary submit-multi-answer" data-submit-multi>Check answers</button>`
      : `<div class="answer-list">${options.map((option, index) => `<button class="answer-option" data-answer="${index}"><b>${type === "true-false" ? "" : `${String.fromCharCode(65 + index)}.`}</b> &nbsp;${escapeHTML(option)}</button>`).join("")}</div>`;
  openModal(`<div class="modal-header"><div><div class="eyebrow">${escapeHTML(session.quiz.subject)} · ${escapeHTML(session.quiz.difficulty)}</div><h2>${escapeHTML(session.quiz.title)}</h2></div><button class="close-modal" aria-label="Exit quiz">×</button></div>
    <div class="play-topline"><span>QUESTION ${session.index + 1} OF ${session.quiz.questions.length}</span><span class="play-timer" id="play-timer">10.0s · up to 1,000 points</span></div><div class="progress-track"><div class="progress-fill" style="width:${(session.index / session.quiz.questions.length) * 100}%"></div></div>
    ${image ? `<img class="play-question-image" src="${image}" alt="Image for question ${session.index + 1}">` : ""}
    <h3 class="play-question">${escapeHTML(question.prompt)}</h3>${answers}<div class="play-feedback" id="play-feedback" aria-live="polite"></div>`, "quiz-play-modal");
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
  const type = question.type || "multiple-choice";
  const correct = type === "short-answer"
    ? normalizeAnswer(selected) === normalizeAnswer(question.answerText)
    : type === "multi-select"
      ? Array.isArray(selected) && Array.isArray(question.answer) && selected.length === question.answer.length && selected.every(index => question.answer.includes(index))
      : selected === question.answer;
  const elapsed = (Date.now() - session.timerStart) / 1000;
  const earned = correct ? Math.round(500 + 500 * Math.max(0, 1 - elapsed / 10)) : 0;
  if (correct) session.score += earned;
  document.querySelectorAll(".answer-option").forEach((option, index) => {
    if ("disabled" in option) option.disabled = true;
    if (type === "multi-select") {
      const correctOptions = Array.isArray(question.answer) ? question.answer : [];
      if (correctOptions.includes(index)) option.classList.add("correct");
      else if (selected.includes(index)) option.classList.add("incorrect");
    } else if (type !== "short-answer") {
      if (index === question.answer) option.classList.add("correct");
      else if (index === selected) option.classList.add("incorrect");
    }
  });
  const shortInput = document.querySelector("#short-answer-input");
  if (shortInput) shortInput.disabled = true;
  document.querySelectorAll("[data-multi-answer]").forEach(input => { input.disabled = true; });
  document.querySelector("[data-submit-short], [data-submit-multi]")?.setAttribute("disabled", "disabled");
  const feedback = document.querySelector("#play-feedback");
  let rightAnswer = "";
  if (!correct) {
    if (type === "short-answer") rightAnswer = ` The answer was: ${question.answerText}.`;
    else if (type === "multi-select") rightAnswer = ` Correct options: ${(question.answer || []).map(index => question.options[index]).join(", ")}.`;
  }
  feedback.textContent = correct ? `Correct! +${earned} points. Faster answers earn more.` : `Not quite — no points this time.${rightAnswer || " The right answer is highlighted."}`;
  const nextButton = document.createElement("button");
  nextButton.className = "button button-primary";
  nextButton.style.cssText = "float:right;padding:8px 12px;font-size:10px";
  nextButton.textContent = session.index + 1 === session.quiz.questions.length ? "See results →" : "Next question →";
  nextButton.addEventListener("click", () => { session.index += 1; renderQuestion(); });
  feedback.append(nextButton);
}
function normalizeAnswer(value) {
  return String(value).trim().toLocaleLowerCase().replace(/[.!?,'"]/g, "").replace(/\s+/g, " ");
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
document.addEventListener("click", event => {const editQuizButton = event.target.closest("[data-edit-quiz]");

if (editQuizButton) {
  alert("Edit button works!");
  editQuiz(editQuizButton.dataset.editQuiz);
  return;
}
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) { event.preventDefault(); activePage = pageButton.dataset.page; libraryFilter = activePage === "my-work" ? "My work" : "All quizzes"; searchQuery = ""; renderPage(); return; }
  if (event.target.closest("#create-button, #create-inline, #empty-create")) { openCreateModal(); return; }
  if (event.target.closest("#create-story, #create-story-empty")) { openCreateStoryModal(); return; }
  const storyFilter = event.target.closest("[data-story-filter]");
  if (storyFilter) { storiesFilter = storyFilter.dataset.storyFilter; activePage = "stories"; renderPage(); return; }
  const storyLink = event.target.closest("[data-read-story]");
  if (storyLink) { openStory(storyLink.dataset.readStory); return; }
  const filter = event.target.closest("[data-filter]");
  if (filter) { libraryFilter = filter.dataset.filter; activePage = "library"; renderPage(); return; }
  const play = event.target.closest("[data-play]");
  if (play) { startQuiz(play.dataset.play); return; }
  const share = event.target.closest("[data-share]");
  if (share) { shareQuiz(share.dataset.share); return; }
  const save = event.target.closest("[data-save]");
  if (save) {
    const id = save.dataset.save;
    state.saved = state.saved.includes(id) ? state.saved.filter(item => item !== id) : [...state.saved, id];
    persist(); renderPage(); showToast(state.saved.includes(id) ? "Quiz saved to your library." : "Quiz removed from saved.");
    return;
  }
  const answer = event.target.closest("[data-answer]");
  if (answer) { answerQuestion(Number(answer.dataset.answer)); return; }
  if (event.target.closest("[data-submit-short]")) {
    const input = document.querySelector("#short-answer-input");
    if (input?.value.trim()) answerQuestion(input.value);
    else showToast("Type an answer before submitting.");
    return;
  }
  if (event.target.closest("[data-submit-multi]")) {
    const selected = [...document.querySelectorAll("[data-multi-answer]:checked")].map(input => Number(input.value));
    if (selected.length) answerQuestion(selected);
    else showToast("Select at least one answer.");
    return;
  }
  if (event.target.closest(".close-modal") || event.target.matches("[data-backdrop]")) { clearInterval(playSession?.timer); playSession = null; closeModal(); return; }
  if (event.target.closest("#add-question")) {
    const count = document.querySelectorAll("[data-question-block]").length;
    if (count >= 100) { showToast("A quiz can have up to 100 questions."); return; }
    document.querySelector("#question-list").insertAdjacentHTML("beforeend", questionBlock(count));
    return;
  }
  const chooseImage = event.target.closest("[data-choose-image]");
  if (chooseImage) { chooseImage.closest(".question-image-editor").querySelector("[data-question-image]").click(); return; }
  const removeImage = event.target.closest("[data-remove-image]");
  if (removeImage) {
    const editor = removeImage.closest(".question-image-editor");
    const block = editor.closest("[data-question-block]");
    delete block.dataset.imageData;
    editor.querySelector("[data-question-image]").value = "";
    editor.querySelector("[data-image-preview]").hidden = true;
    editor.querySelector("[data-choose-image]").hidden = false;
    return;
  }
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
document.addEventListener("change", event => {
  if (event.target.matches("[data-question-type]")) {
    const fields = event.target.closest("[data-question-block]").querySelector("[data-answer-fields]");
    fields.innerHTML = answerFieldsMarkup(event.target.value);
    return;
  }
  if (event.target.matches("[data-question-image]")) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    const block = input.closest("[data-question-block]");
    const editor = input.closest(".question-image-editor");
    const uploadButton = editor.querySelector("[data-choose-image]");
    block.dataset.imagePending = "true";
    uploadButton.disabled = true;
    uploadButton.querySelector("span").textContent = "Preparing image…";
    optimizeQuizImage(file).then(image => {
      block.dataset.imageData = image;
      delete block.dataset.imagePending;
      const preview = editor.querySelector("[data-image-preview]");
      preview.querySelector("img").src = image;
      preview.hidden = false;
      uploadButton.hidden = true;
    }).catch(error => {
      console.error("Could not add question image.", error);
      showToast(error instanceof Error ? error.message : "Could not add this image.");
      delete block.dataset.imagePending;
      input.value = "";
      uploadButton.disabled = false;
      uploadButton.querySelector("span").textContent = "Add question image";
    });
  }
});
document.addEventListener("input", event => {
  if (event.target.id === "quiz-search") { const position = event.target.selectionStart; searchQuery = event.target.value; renderPage(); const input = document.querySelector("#quiz-search"); input.focus(); input.setSelectionRange(position, position); }
});
document.addEventListener("submit", event => {
  if (event.target.id === "create-story-form") {
    event.preventDefault();
    const form = event.target;
    const story = { id: `story-${Date.now()}`, title: form.elements.title.value.trim(), subject: form.elements.subject.value, content: form.elements.content.value.trim(), author: "You", initials: "Y", date: "Just now" };
    if (story.content.length < 20) { showToast("Your story needs at least 20 characters."); return; }
    state.stories.unshift(story);
    persist();
    closeModal();
    activePage = "stories";
    storiesFilter = "My stories";
    renderPage();
    showToast("Your story has been added to My stories.");
    return;
  }
  if (
  event.target.id !== "create-form" &&
  event.target.id !== "edit-quiz-form"
) return;
  event.preventDefault();
  const form = event.target;
  const blocks = [...form.querySelectorAll("[data-question-block]")];
  if (blocks.length > 100) { showToast("A quiz can have up to 100 questions."); return; }
  if (blocks.some(block => block.dataset.imagePending === "true")) { showToast("Wait for your question images to finish preparing."); return; }
  const questions = blocks.map(block => {
    const type = block.querySelector("[data-question-type]").value;
    const question = { type, prompt: block.querySelector('[name="prompt"]').value.trim() };
    if (block.dataset.imageData) question.image = block.dataset.imageData;
    if (type === "short-answer") question.answerText = block.querySelector('[name="answer-text"]').value.trim();
    else if (type === "multi-select") {
      question.options = [...block.querySelectorAll('input[name="option"]')].map(input => input.value.trim());
      question.answer = [...block.querySelectorAll('input[name="correct-option"]:checked')].map(input => Number(input.value));
    } else if (type === "true-false") {
      question.answer = Number(block.querySelector('[name="answer"]').value);
    } else {
      question.options = [...block.querySelectorAll('input[name="option"]')].map(input => input.value.trim());
      question.answer = Number(block.querySelector('[name="answer"]').value);
    }
    return question;
  });
  const invalidQuestion = questions.some(question => !question.prompt ||
    (question.type === "short-answer" && !question.answerText) ||
    (question.type === "multi-select" && (!question.options.every(Boolean) || !question.answer.length)) ||
    (question.type === "multiple-choice" && !question.options.every(Boolean)));
  if (invalidQuestion) { showToast("Complete each question, its answers, and the correct answer."); return; }
  const title = form.elements.title.value.trim();
  const quiz = { id: `custom-${Date.now()}`, title, subject: form.elements.subject.value, difficulty: form.elements.difficulty.value, author: "You", initials: "Y", plays: 0, description: form.elements.description.value.trim(), questions };
  state.quizzes.unshift(quiz);
  persist();
  closeModal();
  activePage = "library";
  libraryFilter = "My work";
  renderPage();
  
const title = form.elements.title.value.trim();

if (!title) {
  showToast("Add a quiz title first.");
  return;
}

const isEditing = form.id === "edit-quiz-form";

if (isEditing) {
  const existingQuiz = state.quizzes.find(
    q => q.id === form.dataset.editQuizId
  );

  if (!existingQuiz) {
    showToast("Quiz not found.");
    return;
  }

  existingQuiz.title = title;
  existingQuiz.subject = form.elements.subject.value;
  existingQuiz.difficulty = form.elements.difficulty.value;
  existingQuiz.description = form.elements.description.value.trim();
  existingQuiz.questions = questions;

} else {
  const quiz = {
    id: `custom-${Date.now()}`,
    title,
    subject: form.elements.subject.value,
    difficulty: form.elements.difficulty.value,
    author: "You",
    initials: "Y",
    plays: 0,
    description: form.elements.description.value.trim(),
    questions
  };

  state.quizzes.unshift(quiz);
}

persist();
closeModal();

activePage = "library";
libraryFilter = "My work";

renderPage();

showToast(
  isEditing
    ? "Your quiz and answers have been updated!"
    : "Your quiz is published and ready to play!"
);

});
document.addEventListener("keydown", event => {
  if (event.key === "Enter" && event.target.id === "short-answer-input") {
    event.preventDefault();
    if (event.target.value.trim()) answerQuestion(event.target.value);
    else showToast("Type an answer before submitting.");
    return;
  }
  if (event.key === "Escape" && document.querySelector("#modal-root").innerHTML) { clearInterval(playSession?.timer); playSession = null; closeModal(); }
});
renderPage();
importQuizFromShareLink();

