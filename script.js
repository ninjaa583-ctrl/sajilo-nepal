
/* ==========================================
   SAJILO NEPAL
   COMPLETE ACTION ENGINE
   Version 2.0
========================================== */

const problemInput = document.getElementById("problemInput");
const findHelp = document.getElementById("findHelp");

let birthAnswers = {
    place: "",
    timing: ""
};

// ==========================================
// 1. WORKFLOW DESIGN
// ==========================================

const workflowCSS = document.createElement("style");

workflowCSS.textContent = `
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
    margin: 12px 0;
}

.workflow-panel h3 {
    color: #101c2c;
    margin: 22px 0 10px;
}

.workflow-panel p {
    color: #64748b;
    margin: 10px 0;
    line-height: 1.7;
}

.workflow-option {
    display: block;
    width: 100%;
    padding: 15px;
    margin: 11px 0;
    border: 1px solid #dce5e3;
    background: #f8fbfa;
    border-radius: 10px;
    text-align: left;
    font-size: 15px;
    cursor: pointer;
    color: #263445;
}

.workflow-option:active {
    background: #edfaf5;
    border-color: #16a085;
}

.workflow-primary {
    display: block;
    width: 100%;
    padding: 15px;
    margin-top: 20px;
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
    font-size: 14px;
}

.workflow-panel li {
    margin: 12px 0 12px 20px;
    line-height: 1.6;
}

.workflow-source {
    display: block;
    margin-top: 18px;
    color: #087e68;
    overflow-wrap: anywhere;
}

.workflow-note {
    padding: 14px;
    background: #edfaf5;
    border-radius: 9px;
    margin-top: 15px;
    font-size: 14px;
    line-height: 1.6;
}

.document-list {
    display: grid;
    gap: 12px;
    margin: 18px 0;
}

.document-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 15px;
    background: #f4f8f7;
    border: 1px solid #dce8e4;
    border-radius: 9px;
    font-size: 14px;
    line-height: 1.5;
    cursor: pointer;
}

.document-check {
    width: 20px;
    height: 20px;
    accent-color: #16a085;
    flex-shrink: 0;
}

.progress-track {
    background: #e7efec;
    height: 11px;
    border-radius: 20px;
    overflow: hidden;
    margin: 15px 0;
}

.progress-bar {
    background: #16a085;
    width: 0%;
    height: 100%;
    transition: width .3s ease;
}

.progress-text {
    color: #087e68 !important;
    font-weight: bold;
    font-size: 13px;
}

@media(max-width:480px) {
    .workflow-panel {
        margin: 20px 12px;
        padding: 17px;
    }
}
`;

document.head.appendChild(workflowCSS);


// ==========================================
// 2. CREATE WORKFLOW AREA
// ==========================================

const workflowPanel = document.createElement("section");

workflowPanel.id = "workflowPanel";
workflowPanel.className = "workflow-panel";
workflowPanel.hidden = true;

const problemBox = document.querySelector(".problem-box");

if (problemBox) {
    problemBox.insertAdjacentElement("afterend", workflowPanel);
}


// ==========================================
// 3. MAIN PROBLEM DETECTOR
// ==========================================

if (findHelp && problemInput) {

    findHelp.addEventListener("click", function () {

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

            birthAnswers = {
                place: "",
                timing: ""
            };

            showBirthQuestionOne();

        } else {

            showOtherProblemMessage();

        }

    });

}


// ==========================================
// 4. OTHER PROBLEM MESSAGE
// ==========================================

function showOtherProblemMessage() {

    workflowPanel.hidden = false;

    workflowPanel.innerHTML = `
        <span class="tag">SAJILO ACTION ENGINE</span>

        <h2>We're expanding our guidance.</h2>

        <p>
            This prototype currently has a birth
            registration demonstration workflow.
            Other services will be added after their
            information is researched and verified.
        </p>

        <button class="workflow-primary"
            onclick="startBirthWorkflow()">
            Try birth registration demo
        </button>
    `;

    scrollToWorkflow();
}


// ==========================================
// 5. FIRST QUESTION
// ==========================================

function showBirthQuestionOne() {

    workflowPanel.hidden = false;

    workflowPanel.innerHTML = `

        <span class="tag">
            SAJILO ACTION ENGINE · QUESTION 1
        </span>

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

    scrollToWorkflow();
}


// ==========================================
// 6. SELECT BIRTH PLACE
// ==========================================

function selectBirthPlace(place) {

    birthAnswers.place = place;

    showBirthQuestionTwo();

}


// ==========================================
// 7. SECOND QUESTION
// ==========================================

function showBirthQuestionTwo() {

    workflowPanel.innerHTML = `

        <span class="tag">
            SAJILO ACTION ENGINE · QUESTION 2
        </span>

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

    scrollToWorkflow();
}


// ==========================================
// 8. SELECT TIMING
// ==========================================

function selectBirthTiming(timing) {

    birthAnswers.timing = timing;

    showBirthActionPlan();

}


// ==========================================
// 9. GENERATE DOCUMENT CHECKLIST
// ==========================================

function getBirthDocuments() {

    let documents = [

        "Check the citizenship documents of the parents.",

        "Prepare the citizenship document of the person reporting the birth."

    ];

    if (birthAnswers.place === "Hospital") {

        documents.push(
            "Ask the hospital for the birth report."
        );

    }

    else if (birthAnswers.place === "Home") {

        documents.push(
            "Prepare the vaccination card, if available."
        );

    }

    else {

        documents.push(
            "Ask your ward office which evidence of birth it accepts."
        );

    }

    return documents;

}


// ==========================================
// 10. FINAL ACTION PLAN
// ==========================================

function showBirthActionPlan() {

    const place = birthAnswers.place;

    const timing = birthAnswers.timing;

    const documents = getBirthDocuments();

    let documentHTML = "";

    documents.forEach((document, index) => {

        documentHTML += `

            <label class="document-item">

                <input
                    type="checkbox"
                    class="document-check"
                    onchange="updateDocumentProgress()"
                >

                <span>${document}</span>

            </label>

        `;

    });


    const timingMessage =
        timing === "Within 35 days"
        ? "The Department states that registration within 35 days is free."
        : "Late registration may involve a fee. Confirm the current fee and procedure with your ward office.";


    workflowPanel.innerHTML = `

        <span class="tag">
            YOUR SAJILO ACTION PLAN
        </span>

        <h2>Birth Registration Guidance</h2>

        <p>
            Birth location:
            <strong>${place}</strong>
            <br>

            Birth timing:
            <strong>${timing}</strong>
        </p>


        <h3>1. Document Ready</h3>

        <p>
            Tick each item after preparing it.
            This is a preliminary checklist.
        </p>

        <div class="progress-track">

            <div id="documentProgressBar"
                class="progress-bar">
            </div>

        </div>

        <p id="documentProgressText"
            class="progress-text">
            0 documents prepared
        </p>

        <div class="document-list">
            ${documentHTML}
        </div>


        <h3>2. Find the relevant office</h3>

        <p>
            The Department's guidance says personal
            events can be registered at the ward office
            of the permanent address or the place where
            the event occurred.
        </p>


        <h3>3. Visit the ward office</h3>

        <p>
            Ask the local registrar to check your
            documents and confirm the exact requirements
            for your situation.
        </p>


        <div class="workflow-note">

            <strong>Fee information</strong>

            <br>

            ${timingMessage}

        </div>


        <div class="workflow-note">

            <strong>Important information</strong>

            <br>

            Your exact document requirements may depend
            on your situation. The checklist is not a
            final eligibility decision. Confirm all
            requirements with your ward office.

        </div>


        <a class="workflow-source"
            href="https://donidcr.gov.np/pages/about-frequently-asked-questions--registration-5/"
            target="_blank"
            rel="noopener">

            Read official Department guidance ↗

        </a>


        <button class="workflow-primary"
            onclick="startBirthWorkflow()">

            Start again

        </button>

    `;

    updateDocumentProgress();

    scrollToWorkflow();

}


// ==========================================
// 11. DOCUMENT PROGRESS TRACKER
// ==========================================

function updateDocumentProgress() {

    const checks = document.querySelectorAll(
        ".document-check"
    );

    const completed = Array.from(checks).filter(
        check => check.checked
    ).length;

    const total = checks.length;

    const percentage = total
        ? (completed / total) * 100
        : 0;

    const progressBar =
        document.getElementById("documentProgressBar");

    const progressText =
        document.getElementById("documentProgressText");

    if (progressBar) {

        progressBar.style.width =
            percentage + "%";

    }

    if (progressText) {

        progressText.textContent =
            completed + " of " +
            total + " documents prepared";

        if (completed === total && total > 0) {

            progressText.textContent =
                "All checklist items marked as prepared!";

        }

    }

}


// ==========================================
// 12. RESTART WORKFLOW
// ==========================================

function startBirthWorkflow() {

    birthAnswers = {
        place: "",
        timing: ""
    };

    showBirthQuestionOne();

}


// ==========================================
// 13. CATEGORY BUTTONS
// ==========================================

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", function () {

        const category = card.dataset.category;

        const names = {

            education:
                "I need help with education and scholarships.",

            government:
                "I need help with government services.",

            agriculture:
                "I need help with agriculture.",

            healthcare:
                "I need help with healthcare.",

            employment:
                "I need help with employment.",

            daily:
                "I need help with a daily life problem."

        };

        problemInput.value =
            names[category] || "";

        problemInput.scrollIntoView({
            behavior: "smooth"
        });

        problemInput.focus();

    });

});


// ==========================================
// 14. SCROLL HELPER
// ==========================================

function scrollToWorkflow() {

    workflowPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==========================================
// 15. START APPLICATION
// ==========================================

console.log(
    "SAJILO NEPAL Action Engine v2.0 loaded successfully."
);

  
