// Highlight the active nav link based on the current file name
(function markActiveNav(){
  const path = window.location.pathname;
  const file = path.substring(path.lastIndexOf("/") + 1) || "index.html";

  document.querySelectorAll("[data-nav]").forEach(a => {
    if (a.getAttribute("href") === file) a.classList.add("active");
  });
})();

// Accordion toggles (Dictionary page)
function toggleAcc(btn){
  const panel = btn.parentElement.querySelector(".acc-panel");
  if (!panel) return;
  panel.classList.toggle("show");
}

// Quiz scoring (Paths page)
function scoreQuiz(){
  const audit = document.querySelectorAll(".q-audit:checked").length;
  const tax = document.querySelectorAll(".q-tax:checked").length;
  const el = document.getElementById("quizResult");
  if (!el) return;

  let msg = "";
  if (audit === 0 && tax === 0){
    msg = "Pick a couple statements. If you're still unsure, do 2–3 coffee chats in each lane and compare what energizes you.";
  } else if (audit > tax){
    msg = "Starting suggestion: lean Audit/Assurance. Next: ask about busy season timing, team structure, and industries served.";
  } else if (tax > audit){
    msg = "Starting suggestion: lean Tax. Next: ask about compliance vs planning, deadlines, and specialties (SALT, international, etc.).";
  } else {
    msg = "Starting suggestion: balanced. Consider applying to both audit and tax roles, then refine after conversations and interviews.";
  }

  el.textContent = msg;
}

function scorePathSelfCheck(){
  const audit = document.querySelectorAll(".q-audit:checked").length;
  const tax = document.querySelectorAll(".q-tax:checked").length;
  const advisory = document.querySelectorAll(".q-advisory:checked").length;

  // Tie-breakers (count toward multiple lanes)
  const bothAT = document.querySelectorAll(".q-both-at:checked").length; // audit + tax
  const bothAA = document.querySelectorAll(".q-both-aa:checked").length; // audit + advisory
  const bothTA = document.querySelectorAll(".q-both-ta:checked").length; // tax + advisory

  const aScore = audit + bothAT + bothAA;
  const tScore = tax + bothAT + bothTA;
  const advScore = advisory + bothAA + bothTA;

  const el = document.getElementById("quizResult");
  if(!el) return;

  const totalChecked =
    document.querySelectorAll(".quiz input[type='checkbox']:checked").length;

  if(totalChecked === 0){
    el.textContent =
      "Pick a few statements first. If you’re truly unsure, start with 2 coffee chats in each lane (audit and tax), then compare what sounds energizing.";
    return;
  }

  // Determine winner(s)
  const scores = [
    { key: "audit", label: "Audit / Assurance", score: aScore },
    { key: "tax", label: "Tax", score: tScore },
    { key: "advisory", label: "Advisory", score: advScore }
  ].sort((x,y) => y.score - x.score);

  const top = scores[0];
  const second = scores[1];

  // If close scores, suggest exploring both
  const close = (top.score - second.score) <= 1;

  // Build explanation based on selected statements
  // (Lightweight and calm, not overly long)
  const why = [];
  if(top.key === "audit"){
    why.push("You selected more structure/team/process items, which often aligns with early-career audit work.");
    why.push("Audit can be a strong foundation for understanding how businesses run and how reporting fits together.");
  } else if(top.key === "tax"){
    why.push("You selected more research/detail/rules items, which often aligns with tax work.");
    why.push("Tax rewards careful reasoning, documentation, and growing deeper in specialties over time.");
  } else {
    why.push("You selected more variety/ambiguity/presentation items, which often aligns with advisory-style work.");
    why.push("Advisory labels vary by firm, but the common theme is solving less-defined problems and communicating recommendations.");
  }

  // Next steps tailored
  let nextSteps = [];
  if(top.key === "audit"){
    nextSteps = [
      "Coffee chat questions: “What does busy season look like?” “How much client interaction do new associates get?”",
      "Try: skim an audit internship posting and list 5 skills it mentions (then match your experiences to those).",
      "Backup option: also talk to one tax professional to compare day-to-day and deadlines."
    ];
  } else if(top.key === "tax"){
    nextSteps = [
      "Coffee chat questions: “How much is compliance vs planning?” “What specialties exist in your office?”",
      "Try: read one short tax-related article/guide and summarize it in 5 bullet points (practice communicating clearly).",
      "Backup option: also talk to one audit professional to compare structure and variety."
    ];
  } else {
    nextSteps = [
      "Coffee chat questions: “What does advisory mean at your firm?” “What skills separate top interns?”",
      "Try: pick a simple business question (cost cutting, pricing, risk) and write a 1-page recommendation outline.",
      "Reality check: also compare with audit/tax roles since “advisory” varies a lot by firm and office."
    ];
  }

  if(close){
    el.innerHTML = `
      <div style="margin-bottom:8px"><strong>Starting suggestion:</strong> ${top.label} (but it’s close with ${second.label}).</div>
      <div style="margin-bottom:8px">${why.join(" ")}</div>
      <div><strong>Next steps:</strong>
        <ul style="margin:6px 0 0; padding-left:18px">
          ${nextSteps.map(s => `<li>${s}</li>`).join("")}
        </ul>
      </div>
    `;
  } else {
    el.innerHTML = `
      <div style="margin-bottom:8px"><strong>Starting suggestion:</strong> ${top.label}.</div>
      <div style="margin-bottom:8px">${why.join(" ")}</div>
      <div><strong>Next steps:</strong>
        <ul style="margin:6px 0 0; padding-left:18px">
          ${nextSteps.map(s => `<li>${s}</li>`).join("")}
        </ul>
      </div>
    `;
  }
}

function resetPathSelfCheck(){
  document.querySelectorAll(".quiz input[type='checkbox']").forEach(cb => cb.checked = false);
  const el = document.getElementById("quizResult");
  if(el) el.textContent = "";
}

