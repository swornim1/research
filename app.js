const STORAGE_KEY = "relay-demo-state-v1";

const defaultState = {
  mode: "buyer",
  route: "overview",
  createStep: 1,
  launched: false,
  reviewerSubmitted: false,
  responses: 36,
  panelSize: 50,
  question: "Which of these names feels most trustworthy for a children’s medicine?",
  context: "A new over-the-counter fever reducer for children ages 2–10. Choose based on the name alone.",
  options: ["Kindra", "Nurtiva", "Mello", "Careli", "PediaSurely"],
  selectedOption: null,
  confidence: 78,
  rationale: "",
  audience: "Parents of children under 10",
  country: "United States",
  deadline: "2 hours",
  counts: [5, 13, 4, 11, 3]
};

let state = loadState();

function loadState() {
  try { return { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) }; }
  catch { return { ...defaultState }; }
}

function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function money(value) { return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value); }
function estimate() { return state.panelSize * 2.25 + 18; }
function completion() { return Math.round((state.responses / state.panelSize) * 100); }
function escapeHTML(value = "") { return value.replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c])); }

function navigate(route) {
  state.route = route;
  if (route === "reviewer") state.mode = "reviewer";
  saveState();
  location.hash = route;
  render();
}

function toast(message) {
  const el = document.getElementById("toast");
  el.querySelector("p").textContent = message;
  el.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function render() {
  const route = state.mode === "reviewer" ? "reviewer" : state.route;
  const views = { overview: overviewView, create: createView, results: resultsView, people: peopleView, reviewer: reviewerView };
  document.getElementById("app").innerHTML = (views[route] || overviewView)();
  document.querySelectorAll(".primary-nav a").forEach(a => a.classList.toggle("active", a.dataset.route === route));
  document.querySelectorAll(".mode-switch button").forEach(b => b.classList.toggle("active", b.dataset.mode === state.mode));
  document.getElementById("breadcrumb").innerHTML = breadcrumb(route);
  bindViewEvents(route);
}

function breadcrumb(route) {
  const names = { overview: "Overview", create: "Studies &nbsp;/&nbsp; <strong>New request</strong>", results: "Studies &nbsp;/&nbsp; <strong>RX-1042</strong>", people: "People", reviewer: "<strong>Reviewer workspace</strong>" };
  return names[route] || names.overview;
}

function overviewView() {
  const status = state.launched ? "Live" : "Draft";
  return `
    <section class="page">
      <div class="hero-card">
        <div>
          <p class="eyebrow">Human judgment infrastructure</p>
          <h1>Ask people what your AI can’t know.</h1>
          <p>Get fast, structured answers from verified people selected for the exact perspective you need.</p>
          <button class="button" data-action="new-request">Create a request <span>→</span></button>
        </div>
        <div class="hero-stat">
          <span><b>Network availability</b><strong>2,418 online</strong></span>
          <div class="meter" style="--progress: 84%"><i></i></div>
        </div>
      </div>

      <div class="stat-grid">
        <div class="stat-card"><small>Responses this month</small><strong>${state.responses}</strong></div>
        <div class="stat-card"><small>Median response time</small><strong>4m 12s</strong></div>
        <div class="stat-card"><small>Verified humans</small><strong>12.8k <span class="delta">↑ 8%</span></strong></div>
        <div class="stat-card"><small>Available balance</small><strong>$486.50</strong></div>
      </div>

      <div class="section-row"><h2>Recent studies</h2><a href="#results" data-action="results">View all →</a></div>
      <article class="study-card" data-action="results" role="button" tabindex="0">
        <div>
          <div class="study-meta"><span class="pill ${state.launched ? "" : "draft"}"><i></i>${status}</span><span class="study-id">RX-1042 · Consumer perception</span></div>
          <h3>${escapeHTML(state.question)}</h3>
          <p>${escapeHTML(state.audience)} · ${escapeHTML(state.country)} · ${state.panelSize} responses</p>
        </div>
        <div class="study-progress">
          <div class="meter" style="--progress:${state.launched ? completion() : 0}%"><i></i></div>
          <span><b>${state.launched ? `${state.responses} of ${state.panelSize}` : "Not started"}</b><b>${state.launched ? completion() + "%" : "Draft"}</b></span>
        </div>
      </article>
    </section>`;
}

function stepper() {
  return `<div class="stepper">
    ${[1,2,3].map((n, i) => `${i ? '<i class="step-line"></i>' : ''}<div class="step ${state.createStep === n ? "active" : state.createStep > n ? "done" : ""}"><b>${state.createStep > n ? "✓" : n}</b><span>${["Question", "Panel", "Review"][i]}</span></div>`).join("")}
  </div>`;
}

function createView() {
  return `<section class="page">
    <div class="page-heading"><div><p class="eyebrow">New judgment request</p><h1>Get a human read.</h1><p class="lead">Turn an uncertain choice into evidence you can act on.</p></div></div>
    ${stepper()}
    <div class="form-layout">
      <div class="panel-card">${state.createStep === 1 ? questionStep() : state.createStep === 2 ? panelStep() : reviewStep()}</div>
      ${estimateCard()}
    </div>
  </section>`;
}

function questionStep() {
  return `<h2>What do you want judged?</h2><p class="lead">Keep it specific. Each reviewer sees the same prompt and choices.</p>
    <div class="field"><label for="question">Question <span>Required</span></label><textarea id="question" maxlength="240">${escapeHTML(state.question)}</textarea></div>
    <div class="field"><label for="context">Context <span>Optional, but helpful</span></label><textarea id="context">${escapeHTML(state.context)}</textarea></div>
    <div class="field"><label>Choices <span>${state.options.length} options</span></label><div class="options-list" id="optionsList">
      ${state.options.map((o,i) => `<div class="option-input"><span>${String.fromCharCode(65+i)}</span><input value="${escapeHTML(o)}" data-option="${i}" aria-label="Option ${i+1}"><button class="remove-option" data-remove="${i}" aria-label="Remove option">×</button></div>`).join("")}
      <button class="add-option" id="addOption">＋ Add another choice</button>
    </div></div>
    <div class="form-actions"><span></span><button class="button primary" data-action="next">Choose your panel →</button></div>`;
}

function panelStep() {
  return `<h2>Who should answer?</h2><p class="lead">Define the lived experience or point of view this decision requires.</p>
    <div class="field-row">
      <div class="field"><label for="panelSize">Panel size</label><select id="panelSize"><option value="25" ${state.panelSize===25?'selected':''}>25 people</option><option value="50" ${state.panelSize===50?'selected':''}>50 people</option><option value="100" ${state.panelSize===100?'selected':''}>100 people</option></select></div>
      <div class="field"><label for="deadline">Speed</label><select id="deadline"><option>30 minutes</option><option ${state.deadline==='2 hours'?'selected':''}>2 hours</option><option>24 hours</option></select></div>
    </div>
    <div class="field"><label for="audience">Required perspective</label><select id="audience"><option ${state.audience.includes('children')?'selected':''}>Parents of children under 10</option><option>Parents of any age</option><option>General population, ages 18+</option><option>Healthcare professionals</option></select></div>
    <div class="field"><label for="country">Location</label><select id="country"><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Any English-speaking country</option></select></div>
    <div class="summary-block"><small>Automatic quality controls</small><div class="summary-tags"><span>✓ Unique verified humans</span><span>✓ Duplicate detection</span><span>✓ Minimum reliability 85</span><span>✓ Balanced sampling</span></div></div>
    <div class="form-actions"><button class="button secondary" data-action="back">← Back</button><button class="button primary" data-action="next">Review request →</button></div>`;
}

function reviewStep() {
  return `<h2>Ready to ask the panel?</h2><p class="lead">Review the brief. Your card is authorized only when the request starts.</p>
    <div class="summary-block"><small>Question</small><p>${escapeHTML(state.question)}</p></div>
    <div class="summary-block"><small>Choices</small><div class="summary-tags">${state.options.map(o => `<span>${escapeHTML(o)}</span>`).join("")}</div></div>
    <div class="summary-block"><small>Panel</small><p>${state.panelSize} unique, verified ${escapeHTML(state.audience.toLowerCase())} in the ${escapeHTML(state.country)} · expected in ${escapeHTML(state.deadline)}</p></div>
    <div class="summary-block"><small>Result</small><p>Ranked choices, response distribution, anonymized comments, confidence score, and JSON export.</p></div>
    <div class="form-actions"><button class="button secondary" data-action="back">← Back</button><button class="button primary large" data-action="launch">Launch for ${money(estimate())} <span>→</span></button></div>`;
}

function estimateCard() {
  return `<aside class="panel-card estimate-card"><h3>Live estimate</h3>
    <div class="estimate-row"><span>${state.panelSize} reviewer rewards</span><strong>${money(state.panelSize * 2.25)}</strong></div>
    <div class="estimate-row"><span>Verification & quality</span><strong>$10.00</strong></div>
    <div class="estimate-row"><span>Platform fee</span><strong>$8.00</strong></div>
    <div class="estimate-total"><span>Estimated total</span><strong>${money(estimate())}</strong></div>
    <div class="security-note"><span>♢</span><span>You only pay for accepted responses from panel-matched humans.</span></div>
  </aside>`;
}

function resultsView() {
  if (!state.launched) return `<section class="page"><div class="page-heading"><div><p class="eyebrow">Study RX-1042</p><h1>This request is still a draft.</h1><p class="lead">Finish the brief and launch it to see human responses appear here.</p></div><button class="button primary" data-action="continue-draft">Continue setup →</button></div>${overviewStudyPreview()}</section>`;
  const total = state.counts.reduce((a,b)=>a+b,0);
  const max = Math.max(...state.counts);
  const winner = state.counts.indexOf(max);
  return `<section class="page">
    <div class="page-heading"><div><p class="eyebrow">Live results</p><h1>What people actually think.</h1><p class="lead">Responses update as verified panel members complete the request.</p></div><button class="button secondary" data-action="copy-json">⌘ Copy JSON</button></div>
    <div class="result-header"><div class="study-meta"><span class="pill"><i></i>Collecting</span><span class="study-id">RX-1042 · Created just now</span></div><h2>${escapeHTML(state.question)}</h2><p>${escapeHTML(state.audience)} · ${escapeHTML(state.country)}</p></div>
    <div class="result-layout"><div class="chart-card"><h3>Response distribution</h3><p>${total} accepted responses · ${completion()}% of target panel</p>
      <div class="bar-list">${state.options.map((o,i) => { const pct = total ? Math.round(state.counts[i]/total*100) : 0; return `<div class="bar-row ${i===winner?'winner':''}"><span class="bar-label">${escapeHTML(o)} ${i===winner?'✦':''}</span><div class="bar-track"><div class="bar-fill" style="--width:${pct}%"></div></div><span class="bar-value"><strong>${pct}%</strong>${state.counts[i]}</span></div>` }).join("")}</div>
      <div class="insight"><strong>Early signal:</strong> ${escapeHTML(state.options[winner])} leads because reviewers associate it with care, credibility, and a calm clinical tone. The result is directional until the full panel completes.</div>
    </div>
    <aside class="side-stack"><div class="mini-card"><h3>Panel progress</h3><div class="metric-big">${state.responses}<small> / ${state.panelSize} people</small></div><div class="meter" style="--progress:${completion()}%; margin-top:14px"><i></i></div><div class="trust-row"><span>Median response</span><strong>3m 48s</strong></div><div class="trust-row"><span>Rejected by quality</span><strong>2</strong></div><div class="trust-row"><span>Unique humans</span><strong class="good">100% verified</strong></div></div>
      <div class="mini-card"><h3>Developer response</h3><div class="api-code">{<br>&nbsp; <span class="key">"status"</span>: <span class="string">"collecting"</span>,<br>&nbsp; <span class="key">"responses"</span>: ${state.responses},<br>&nbsp; <span class="key">"leader"</span>: <span class="string">"${escapeHTML(state.options[winner])}"</span>,<br>&nbsp; <span class="key">"confidence"</span>: 0.82<br>}</div></div>
      <button class="button primary" data-action="reviewer-mode">Answer as a reviewer →</button>
    </aside></div>
  </section>`;
}

function overviewStudyPreview() {
  return `<article class="study-card"><div><div class="study-meta"><span class="pill draft"><i></i>Draft</span><span class="study-id">RX-1042</span></div><h3>${escapeHTML(state.question)}</h3><p>${state.options.length} choices · ${state.panelSize} reviewers</p></div></article>`;
}

function reviewerView() {
  if (state.reviewerSubmitted) return `<section class="page reviewer-page"><div class="reviewer-welcome">${reviewerIdentity()}<div class="earnings"><small>Available earnings</small><strong>$18.25</strong></div></div><div class="task-card"><div class="completed-state"><div class="success-ring">✓</div><h2>Response accepted</h2><p>You earned $2.25. Your identity stays private and your judgment helps shape a real decision.</p><button class="button secondary" data-action="buyer-results">See buyer results →</button></div></div></section>`;
  return `<section class="page reviewer-page"><div class="reviewer-welcome">${reviewerIdentity()}<div class="earnings"><small>Available earnings</small><strong>$16.00</strong></div></div>
    <article class="task-card"><div class="task-top"><div><span class="pill"><i></i>Matched to you</span></div><div class="task-reward">$2.25</div></div>
      <div class="task-body"><p class="eyebrow">One-question judgment · about 2 minutes</p><h2>${escapeHTML(state.question)}</h2><p class="task-context">${escapeHTML(state.context)} Your response is anonymous to the buyer.</p>
        <div class="choice-list">${state.options.map((o,i)=>`<label class="choice ${state.selectedOption===i?'selected':''}"><input type="radio" name="choice" value="${i}" ${state.selectedOption===i?'checked':''}><span class="radio-mark"></span><span>${escapeHTML(o)}</span></label>`).join("")}</div>
        <div class="field"><label for="rationale">What drove your choice? <span>Optional</span></label><textarea id="rationale" placeholder="A sentence is enough…">${escapeHTML(state.rationale)}</textarea></div>
        <div class="confidence-wrap"><label for="confidence" style="font-size:11px;font-weight:600">How confident are you? <strong id="confidenceValue">${state.confidence}%</strong></label><input id="confidence" type="range" min="25" max="100" value="${state.confidence}"><div class="confidence-labels"><span>Gut reaction</span><span>Very certain</span></div></div>
      </div><footer class="task-footer"><small>🔒 Verified response · identity hidden from buyer</small><button class="button primary" data-action="submit-response" ${state.selectedOption===null?'disabled':''}>Submit response →</button></footer>
    </article></section>`;
}

function reviewerIdentity() {
  return `<div class="reviewer-id"><span class="avatar">MR</span><span><strong>Maria R. <span class="verified">✓</span></strong><small>Verified parent · Reliability 94</small></span></div>`;
}

function peopleView() {
  const people = [
    ["MR", "Maria R.", "Parent · Southwest US", 94, "Consumer health"],
    ["JL", "Jordan L.", "Product designer · NYC", 91, "Visual taste"],
    ["AT", "Aisha T.", "Nurse · Midwest US", 97, "Healthcare"],
    ["DK", "Daniel K.", "Founder · London", 88, "Naming & brand"],
    ["SP", "Sofia P.", "Parent · California", 96, "Family products"],
    ["EW", "Evan W.", "Musician · Toronto", 90, "Audio & culture"]
  ];
  return `<section class="page"><div class="page-heading"><div><p class="eyebrow">Judgment network</p><h1>People, not datapoints.</h1><p class="lead">Each profile represents verified context, demonstrated reliability, and consented availability.</p></div><button class="button secondary">Filters ⌄</button></div><div class="people-grid">${people.map(p=>`<article class="person-card"><div class="person-top"><span class="avatar">${p[0]}</span><span><strong>${p[1]} <span class="verified">✓</span></strong><small>${p[2]}</small></span></div><div class="summary-tags"><span>${p[4]}</span></div><div class="score-line"><span>Reliability</span><strong>${p[3]} / 100</strong></div><div class="meter" style="--progress:${p[3]}%;margin-top:7px"><i></i></div></article>`).join("")}</div></section>`;
}

function bindViewEvents(route) {
  document.querySelectorAll("[data-action]").forEach(el => el.addEventListener("click", () => handleAction(el.dataset.action)));
  if (route === "create") bindCreateEvents();
  if (route === "reviewer") bindReviewerEvents();
}

function bindCreateEvents() {
  const question = document.getElementById("question");
  const context = document.getElementById("context");
  if (question) question.addEventListener("input", e => { state.question = e.target.value; saveState(); });
  if (context) context.addEventListener("input", e => { state.context = e.target.value; saveState(); });
  document.querySelectorAll("[data-option]").forEach(input => input.addEventListener("input", e => { state.options[+e.target.dataset.option] = e.target.value; saveState(); }));
  document.querySelectorAll("[data-remove]").forEach(btn => btn.addEventListener("click", () => { if (state.options.length > 2) { state.options.splice(+btn.dataset.remove,1); state.counts.splice(+btn.dataset.remove,1); saveState(); render(); } }));
  document.getElementById("addOption")?.addEventListener("click", () => { if (state.options.length < 7) { state.options.push(""); state.counts.push(0); saveState(); render(); } });
  document.getElementById("panelSize")?.addEventListener("change", e => { state.panelSize = +e.target.value; saveState(); render(); });
  document.getElementById("deadline")?.addEventListener("change", e => { state.deadline = e.target.value; saveState(); });
  document.getElementById("audience")?.addEventListener("change", e => { state.audience = e.target.value; saveState(); });
  document.getElementById("country")?.addEventListener("change", e => { state.country = e.target.value; saveState(); });
}

function bindReviewerEvents() {
  document.querySelectorAll('.choice input').forEach(input => input.addEventListener("change", e => { state.selectedOption = +e.target.value; saveState(); render(); }));
  document.getElementById("rationale")?.addEventListener("input", e => { state.rationale = e.target.value; saveState(); });
  document.getElementById("confidence")?.addEventListener("input", e => { state.confidence = +e.target.value; document.getElementById("confidenceValue").textContent = `${state.confidence}%`; saveState(); });
}

function handleAction(action) {
  if (action === "new-request") { state.createStep = 1; navigate("create"); }
  if (action === "results") navigate("results");
  if (action === "continue-draft") navigate("create");
  if (action === "next") { state.createStep = Math.min(3, state.createStep + 1); saveState(); render(); window.scrollTo({top:0,behavior:'smooth'}); }
  if (action === "back") { state.createStep = Math.max(1, state.createStep - 1); saveState(); render(); }
  if (action === "launch") { state.launched = true; state.responses = 36; saveState(); toast("Request launched — matching 50 verified parents"); setTimeout(() => navigate("results"), 500); }
  if (action === "reviewer-mode") { state.mode = "reviewer"; saveState(); render(); }
  if (action === "submit-response" && state.selectedOption !== null) { state.reviewerSubmitted = true; state.responses += 1; state.counts[state.selectedOption] = (state.counts[state.selectedOption] || 0) + 1; saveState(); toast("Response verified and accepted"); render(); }
  if (action === "buyer-results") { state.mode = "buyer"; state.route = "results"; saveState(); render(); }
  if (action === "copy-json") {
    const winner = state.options[state.counts.indexOf(Math.max(...state.counts))];
    navigator.clipboard?.writeText(JSON.stringify({study_id:"RX-1042",status:"collecting",responses:state.responses,target:state.panelSize,leader:winner,confidence:.82},null,2));
    toast("Result JSON copied to clipboard");
  }
}

document.querySelectorAll(".primary-nav a").forEach(a => a.addEventListener("click", e => { e.preventDefault(); state.mode = "buyer"; navigate(a.dataset.route); }));
document.querySelectorAll(".mode-switch button").forEach(b => b.addEventListener("click", () => { state.mode = b.dataset.mode; if (state.mode === "buyer" && state.route === "reviewer") state.route = "overview"; saveState(); render(); }));
document.getElementById("resetDemo").addEventListener("click", () => { state = { ...defaultState, options:[...defaultState.options], counts:[...defaultState.counts] }; saveState(); toast("Demo reset to its starting point"); navigate("overview"); });
window.addEventListener("hashchange", () => { const route = location.hash.slice(1); if (["overview","create","results","people"].includes(route)) { state.route = route; state.mode = "buyer"; saveState(); render(); } });

if (location.hash) {
  const initialRoute = location.hash.slice(1);
  if (["overview","create","results","people","reviewer"].includes(initialRoute)) state.route = initialRoute;
}
render();
