
// ==========================================
// SAJILO NEPAL - PROBLEM TO ACTION ENGINE
// Version 1.0
// ==========================================

const problemInput = document.getElementById("problemInput");
const findHelp = document.getElementById("findHelp");

let birthAnswers = {
  place: "",
  timing: ""
};

// Add workflow styles
const workflowStyles = document.createElement("style");

workflowStyles.textContent = `
.workflow-panel {
  max-width: 650px;
  margin: 25px auto;
  padding: 22px;
  background: #ffffff;
  color: #263445;
  border: 1px solid #dce8e4;
  border-radius: 14px;
  text-align: left;
}
.workflow-panel h2 {
  color: #101c2c;
  margin: 10px 0;
}
.workflow-panel p {
  color: #64748b;
  margin: 10px 0;
}
.workflow-option {
  display: block;
  width: 100%;
  padding: 14px;
  margin: 10px 0;
  border: 1px solid #dce5e3;
  background: #f8fbfa;
  border-radius: 9px;
  text-align: left;
  font-size: 15px;
  cursor: pointer;
  color: #263445;
}
.workflow-option:hover {
  border-color: #16a085;
  background: #edfaf5;
}
.workflow-primary {
  display: block;
  width: 100%;
  padding: 14px;
  margin-top: 15px;
  border: 0;
  border-radius: 9px;
  color: white;
  background: #16a085;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
}
.workflow-back {
  border: 0;
  background: transparent;
  color: #16a085;
  padding: 12px 0;
  cursor: pointer;
}
.workflow-panel li {
  margin: 10px 0 10px 20px;
}
.workflow-source {
  display: block;
  margin-top: 15px;
  color: #087e68;
  overflow-wrap: anywhere;
}
.workflow-note {
  padding: 13px;
  background: #edfaf5;
  border-radius: 9px;
  margin-top: 15px;
  font-size: 14px;
}
`;

document.head.appendChild(workflowStyles);

// Create workflow display area
const workflowPanel = document.createElement("section");
workflowPanel.id = "workflowPanel";
workflowPanel.className = "workflow-panel";
workflowPanel.hidden = true;

const problemBox = document.querySelector(".problem-box");
problemBox.insertAdjacentElement("afterend", workflowPanel);

// Start button
findHelp.addEventListener("click", () => {
  const problem = problemInput.value.trim().toLowerCase();

  if (!problem) {
    alert("Please describe your problem first.");
    return;
  }

  const birthKeywords = [
    "birth",
    "birth registration",
    "birth certificate",
    "janma",
    "janma darta",
    "जन्म",
    "जन्म दर्ता"
  ];

  const isBirthProblem = birthKeywords.some(word =>
    problem.includes(word)
  );

  if (isBirthProblem) {
    birthAnswers = { place: "", timing: "" };
    showBirthQuestionOne();
  } else {
    workflowPanel.hidden = false;
    workflowPanel.innerHTML = `
      <h2>We're building your action plan</h2>
      <p>
        This first version supports the birth registration
        demonstration workflow. Other problem categories
        will be added after their information is verified.
      </p>
      <button class="workflow-primary" onclick="startBirthWorkflow()">
        Try birth registration demo
      </button>
    `;

    workflowPanel.scrollIntoView({ behavior: "smooth" });
  }
});

// Question 1
function showBirthQuestionOne() {
  workflowPanel.hidden = false;

  workflowPanel.innerHTML = `
    <span class="tag">SAJILO ACTION ENGINE · 1/2</span>
    <h2>Birth Registration</h2>
    <p>Where did the birth take place?</p>

    <button class="workflow-option"
      onclick="selectBirthPlace('Hospital')">
      🏥 At a hospital or health institution
    </button>

    <button class="workflow-option"
      onclick="selectBirthPlace('Home')">
      🏠 At home
    </button>

    <button class="workflow-option"
      onclick="selectBirthPlace('Other')">
      📍 Somewhere else
    </button>
  `;

  workflowPanel.scrollIntoView({ behavior: "smooth" });
}

function selectBirthPlace(place) {
  birthAnswers.place = place;
  showBirthQuestionTwo();
}

// Question 2
function showBirthQuestionTwo() {
  workflowPanel.innerHTML = `
    <span class="tag">SAJILO ACTION ENGINE · 2/2</span>
    <h2>When did the birth happen?</h2>
    <p>Select the situation that applies.</p>

    <button class="workflow-option"
      onclick="selectBirthTiming('Within 35 days')">
      Within the last 35 days
    </button>

    <button class="workflow-option"
      onclick="selectBirthTiming('More than 35 days ago')">
      More than 35 days ago
    </button>

    <button class="workflow-back"
      onclick="showBirthQuestionOne()">
      ← Go back
    </button>
  `;
}

function selectBirthTiming(timing) {
  birthAnswers.timing = timing;
  showBirthActionPlan();
}

// Generate action plan
function showBirthActionPlan() {
  const place = birthAnswers.place;
  const timing = birthAnswers.timing;

  let documents = `
    <li>Copy of the citizenship certificate of the mother or father.</li>
    <li>Copy of the citizenship certificate of the person reporting the birth.</li>
  `;

  if (place === "Hospital") {
    documents += `
      <li>Birth report issued by the hospital or health institution.</li>
    `;
  } else if (place === "Home") {
    documents += `
      <li>Vaccination card, as listed by the Department for home births.</li>
    `;
  } else {
    documents += `
      <li>Ask the relevant ward office which birth evidence it accepts for your situation.</li>
    `;
  }

  const feeMessage =
    timing === "Within 35 days"
      ? "The Department says registration within 35 days is free."
      : "The Department says late registration requires a late fee. Confirm the applicable amount with your ward office.";

  workflowPanel.innerHTML = `
    <span class="tag">YOUR SAJILO ACTION PLAN</span>
    <h2>Birth Registration Guidance</h2>

    <p>
      Birth location: <strong>${place}</strong><br>
      Timing: <strong>${timing}</strong>
    </p>

    <h3>1. Prepare these documents</h3>
    <ul>${documents}</ul>

    <h3>2. Find the relevant office</h3>
    <p>
      The Department says personal events can be registered
      at the ward office of the person's permanent address
      or the place where the event occurred.
    </p>

    <h3>3. Visit the ward office</h3>
    <p>
      The local registrar checks the documents, registers
      the event and issues the certificate.
    </p>

    <div class="workflow-note">
      <strong>Fee information</strong><br>
      ${feeMessage}
    </div>

    <div class="workflow-note">
      <strong>Important:</strong>
      Special situations may need additional documents
      or local verification. For example, the Department
      mentions a police report in certain cases where
      the father's whereabouts are unknown.
      Confirm your exact requirements with your ward office.
    </div>

    <a class="workflow-source"
      href="https://donidcr.gov.np/pages/about-frequently-asked-questions--registration-5/"
      target="_blank" rel="noopener">
      Read official Department guidance ↗
    </a>

    <button class="workflow-primary" onclick="startBirthWorkflow()">
      Start again
    </button>
  `;

  workflowPanel.scrollIntoView({ behavior: "smooth" });
}

// Restart workflow
function startBirthWorkflow() {
  birthAnswers = { place: "", timing: "" };
  showBirthQuestionOne();
}

// Category buttons
document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;

    const names = {
      education: "I need help with education and scholarships.",
      government: "I need help with government services.",
      agriculture: "I need help with agriculture.",
      healthcare: "I need help with healthcare.",
      employment: "I need help with employment.",
      daily: "I need help with a daily life problem."
    };

    problemInput.value = names[category] || "";
    problemInput.scrollIntoView({ behavior: "smooth" });
    problemInput.focus();
  });
});

console.log("SAJILO NEPAL Action Engine loaded.");
  
