/* ==========================================================
   SAJILO NEPAL 4.0 — script.js
   PART 1/4: core, translations, storage, language engine
   ========================================================== */
"use strict";

const SN_VERSION = "4.0";
const STORE_KEY = "sajilo-nepal-v4";
const $ = (id) => document.getElementById(id);

/* ---------- Global state (option IDs only, never personal data) ---------- */
const state = {
  lang: "en",
  view: "none",      // none | choose | question | plan
  cat: null,
  answers: {},
  qIndex: 0,
  detected: false,   // true if category came from keyword matching
  candidates: []
};

/* ---------- Central translation database ---------- */
const DICT = {
  en: {
    doc_title: "SAJILO NEPAL — Every problem has a next step",
    skip: "Skip to content",
    nav_home: "Home", nav_services: "Explore services", nav_how: "How it works", nav_about: "About", nav_contact: "Contact",
    hero_pill: "Koshi Province · Independent guidance project",
    hero_title: "Every problem has a next step.",
    hero_sub: "Tell us what you're facing. Discover clear guidance, useful information and practical steps to move forward.",
    input_label: "Describe your problem",
    input_ph: "Example: I need birth registration for my baby",
    find_btn: "Find my next step", clear_btn: "Clear", try_label: "Try:",
    ex_birth: "I need birth registration", ex_scholar: "I want a scholarship",
    ex_farm: "Farming subsidy information", ex_road: "Road problem in my ward",
    hero_privacy: "Your text stays in your browser. Please do not type citizenship numbers, passwords or other private details.",
    fc1: "Documents", fc2: "Right office", fc3: "Next step",
    wf_heading: "Your guided workflow",
    cat_title: "What do you need help with?", cat_sub: "Choose an area to start a guided workflow.",
    c_birth: "Birth registration", c_birth_d: "Register a birth and know what to ask for.",
    c_education: "Education and scholarships", c_education_d: "Scholarships, admission and study support.",
    c_agriculture: "Agriculture and farming", c_agriculture_d: "Subsidies, training and technical advice.",
    c_health: "Healthcare", c_health_d: "Facilities, insurance and public services.",
    c_local: "Local government and community", c_local_d: "Roads, water, drainage and waste.",
    c_employment: "Employment and skills", c_employment_d: "Jobs, training and small business.",
    c_social: "Social support", c_social_d: "Allowances and community support.",
    c_public: "Public services", c_public_d: "Find the office that handles your request.",
    c_other: "Other everyday problems", c_other_d: "Not sure? Start here for general guidance.",
    how_title: "How it works", how_sub: "Three simple stages from confusion to clarity.",
    how1_t: "Describe your problem", how1_d: "Write it in English, Nepali or both, or pick a category.",
    how2_t: "Answer relevant questions", how2_d: "Questions change based on your earlier answers.",
    how3_t: "Follow your action plan", how3_d: "Get steps, a document checklist and who to ask.",
    why_title: "Why SAJILO NEPAL", why_sub: "A structured Problem-to-Action Engine, not another chatbot.",
    why1_t: "Structured, not guessed", why1_d: "Rule-based keyword matching and guided questions. If unsure, we ask you to choose.",
    why2_t: "Personalized plans", why2_d: "Your answers change the steps, documents and warnings you see.",
    why3_t: "Bilingual", why3_d: "Switch between English and Nepali at any time without losing progress.",
    why4_t: "Transparent", why4_d: "Every plan shows what is general guidance and what still needs official verification.",
    priv_title: "How we protect your privacy",
    priv1: "No account, no tracking, no server storing your problem text.",
    priv2: "We never ask for citizenship numbers, passwords or sensitive documents.",
    priv3: "Only non-sensitive checklist progress is saved on your own device.",
    priv4: "We do not submit applications to any government office.",
    faq_title: "Frequently asked questions",
    faq1_q: "Is SAJILO NEPAL a government service?", faq1_a: "No. It is an independent guidance project. Always confirm requirements with the relevant office.",
    faq2_q: "Is this artificial intelligence?", faq2_a: "No. It uses keyword matching and structured questions. We do not claim it is AI.",
    faq3_q: "Are the document lists official?", faq3_a: "No. They are general suggestions of what to ask about. Official requirements may differ.",
    faq4_q: "What happens to my data?", faq4_a: "Your text is processed in your browser. Only checklist ticks are saved locally on your device.",
    about_title: "About the project",
    about_p1: "SAJILO NEPAL helps people understand their next step when facing everyday problems. We are starting with Koshi Province and plan to grow toward all seven provinces.",
    about_p2: "This version is a static prototype. Verified office directories and official sources will be added only after they are checked.",
    contact_title: "Contact and feedback",
    contact_sub: "Found a mistake or have an idea? This opens a public GitHub issue on the project page.",
    fb_type: "Type", fb_idea: "Idea", fb_error: "Wrong information", fb_bug: "Website problem",
    fb_text: "Your message (do not include private details)", fb_send: "Open feedback on GitHub",
    footer_tag: "Every problem has a next step.",
    footer_disc: "Independent guidance project. Not a government authority. Information is general and must be confirmed with the relevant office. In a medical emergency, seek immediate help.",
    footer_ver: "Version 4.0 prototype",
    dlg_title: "Start over?", dlg_text: "Your current answers and checklist progress will be cleared.",
    dlg_cancel: "Cancel", dlg_ok: "Yes, start over",

    /* dynamic UI */
    err_empty: "Please describe your problem or choose a category below.",
    err_short: "Please write a little more (at least 3 characters).",
    loading: "Preparing your next step…",
    detected: "Matched by keywords: {cat}",
    kw_note: "This is simple keyword matching, not artificial intelligence.",
    not_right: "Not right? Choose another area",
    unsure_title: "Which area fits best?",
    unsure_none: "We could not match your words to an area. Pick the closest one below or try different words.",
    unsure_multi: "Your words fit more than one area. Please choose one.",
    examples_label: "Examples:",
    suggest_label: "Possible areas:",
    history_label: "Recent areas:", history_clear: "Clear history", history_cleared: "History cleared.",
    q_of: "Question {n} of {total}",
    choose_one: "Please choose one option to continue.",
    btn_back: "Back", btn_continue: "Continue", btn_see_plan: "See my action plan",
    btn_restart: "Start over", btn_close: "Close",
    reset_title: "Reset checklist?", reset_text: "All ticks on this checklist will be cleared.", reset_ok: "Yes, reset",
    plan_eyebrow: "Your action plan",
    plan_summary: "Problem summary", plan_answers: "Your answers",
    plan_steps: "Recommended next steps", plan_docs: "Possible documents to ask about",
    plan_office: "Who to contact", plan_warnings: "Important warnings",
    plan_followup: "Suggested follow-up", plan_progress: "Checklist progress",
    count_done: "Completed: {n}", count_left: "Remaining: {n}",
    done_all: "All checklist items are ready. Confirm requirements with the office before you go.",
    btn_reset_check: "Reset checklist", btn_print: "Print", btn_download: "Download as text",
    general_tag: "General guidance",
    source_title: "Official source", source_pending: "Awaiting verification", source_verified: "Verified",
    source_pending_text: "No verified official source has been added for this guidance yet. Confirm everything with the relevant office.",
    verify_note: "This is general guidance from an independent project, not an official decision. Requirements, fees and timelines can change. Confirm with the relevant office.",
    local_note: "Only your checklist ticks are saved on this device. No identity details are stored.",
    emergency: "Medical emergency: seek immediate help from emergency services or the nearest health facility. Do not wait for this guidance.",
    toast_restored: "Your previous progress was restored.",
    toast_reset: "Checklist reset.",
    toast_downloaded: "Plan downloaded.",
    toast_printing: "Opening the print dialog…",
    toast_error: "Something went wrong. Please try again.",
    fb_empty: "Please write a short message first.",
    fb_opened: "Opening the GitHub feedback page…",
    exp_title: "SAJILO NEPAL — Action plan",
    exp_date: "Date",
    lang_toggle_label: "Switch language to Nepali"
  },

  ne: {
    doc_title: "सजिलो नेपाल — हरेक समस्याको अर्को कदम हुन्छ",
    skip: "मुख्य सामग्रीमा जानुहोस्",
    nav_home: "गृहपृष्ठ", nav_services: "सेवाहरू हेर्नुहोस्", nav_how: "कसरी काम गर्छ", nav_about: "हाम्रो बारेमा", nav_contact: "सम्पर्क",
    hero_pill: "कोशी प्रदेश · स्वतन्त्र मार्गदर्शन परियोजना",
    hero_title: "हरेक समस्याको अर्को कदम हुन्छ।",
    hero_sub: "तपाईंले के सामना गरिरहनुभएको छ भन्नुहोस्। स्पष्ट मार्गदर्शन, उपयोगी जानकारी र अगाडि बढ्न व्यावहारिक कदमहरू पाउनुहोस्।",
    input_label: "आफ्नो समस्या लेख्नुहोस्",
    input_ph: "उदाहरण: मलाई बच्चाको जन्म दर्ता गर्न सहयोग चाहिन्छ",
    find_btn: "मेरो अर्को कदम खोज्नुहोस्", clear_btn: "खाली गर्नुहोस्", try_label: "प्रयास गर्नुहोस्:",
    ex_birth: "मलाई जन्म दर्ता गर्न सहयोग चाहिन्छ", ex_scholar: "मलाई छात्रवृत्ति चाहिन्छ",
    ex_farm: "कृषि अनुदानको जानकारी", ex_road: "मेरो वडामा सडकको समस्या छ",
    hero_privacy: "तपाईंले लेखेको पाठ तपाईंको ब्राउजरमै रहन्छ। कृपया नागरिकता नम्बर, पासवर्ड वा अन्य निजी विवरण नलेख्नुहोस्।",
    fc1: "कागजात", fc2: "सही कार्यालय", fc3: "अर्को कदम",
    wf_heading: "तपाईंको निर्देशित प्रक्रिया",
    cat_title: "तपाईंलाई कुन विषयमा सहयोग चाहिन्छ?", cat_sub: "निर्देशित प्रक्रिया सुरु गर्न क्षेत्र छान्नुहोस्।",
    c_birth: "जन्म दर्ता", c_birth_d: "जन्म दर्ता गर्दा के सोध्ने भन्ने जान्नुहोस्।",
    c_education: "शिक्षा तथा छात्रवृत्ति", c_education_d: "छात्रवृत्ति, भर्ना र अध्ययन सहयोग।",
    c_agriculture: "कृषि तथा खेती", c_agriculture_d: "अनुदान, तालिम र प्राविधिक सल्लाह।",
    c_health: "स्वास्थ्य सेवा", c_health_d: "स्वास्थ्य संस्था, बीमा र सार्वजनिक सेवा।",
    c_local: "स्थानीय सरकार तथा समुदाय", c_local_d: "सडक, खानेपानी, ढल र फोहोरमैला।",
    c_employment: "रोजगारी तथा सीप", c_employment_d: "रोजगारी, तालिम र सानो व्यवसाय।",
    c_social: "सामाजिक सहयोग", c_social_d: "भत्ता तथा सामुदायिक सहयोग।",
    c_public: "सार्वजनिक सेवा", c_public_d: "तपाईंको अनुरोध हेर्ने कार्यालय पत्ता लगाउनुहोस्।",
    c_other: "अन्य दैनिक समस्या", c_other_d: "निश्चित छैन? सामान्य मार्गदर्शनका लागि यहाँबाट सुरु गर्नुहोस्।",
    how_title: "कसरी काम गर्छ", how_sub: "अन्योलबाट स्पष्टतातर्फ तीन सजिला चरण।",
    how1_t: "आफ्नो समस्या बताउनुहोस्", how1_d: "अंग्रेजी, नेपाली वा दुवैमा लेख्नुहोस्, वा क्षेत्र छान्नुहोस्।",
    how2_t: "सम्बन्धित प्रश्नको उत्तर दिनुहोस्", how2_d: "तपाईंका अघिल्ला उत्तरअनुसार प्रश्नहरू फेरिन्छन्।",
    how3_t: "कार्ययोजना पछ्याउनुहोस्", how3_d: "कदमहरू, कागजात सूची र कसलाई सोध्ने भन्ने पाउनुहोस्।",
    why_title: "किन सजिलो नेपाल", why_sub: "संरचित समस्या-देखि-कार्य प्रणाली, अर्को च्याटबट होइन।",
    why1_t: "अनुमान होइन, संरचना", why1_d: "नियममा आधारित शब्द मिलान र निर्देशित प्रश्न। निश्चित नभए तपाईंलाई छान्न भनिन्छ।",
    why2_t: "व्यक्तिगत योजना", why2_d: "तपाईंका उत्तरले कदम, कागजात र चेतावनी फेर्छन्।",
    why3_t: "द्विभाषी", why3_d: "प्रगति नगुमाई जुनसुकै बेला अंग्रेजी र नेपाली बदल्नुहोस्।",
    why4_t: "पारदर्शी", why4_d: "हरेक योजनामा के सामान्य मार्गदर्शन हो र के आधिकारिक रूपमा पुष्टि हुन बाँकी छ देखाइन्छ।",
    priv_title: "हामी तपाईंको गोपनीयता कसरी जोगाउँछौं",
    priv1: "कुनै खाता, ट्र्याकिङ वा तपाईंको समस्या सुरक्षित गर्ने सर्भर छैन।",
    priv2: "हामी नागरिकता नम्बर, पासवर्ड वा संवेदनशील कागजात कहिल्यै माग्दैनौं।",
    priv3: "तपाईंको आफ्नै यन्त्रमा केवल गैर-संवेदनशील सूचीको प्रगति सुरक्षित हुन्छ।",
    priv4: "हामी कुनै सरकारी कार्यालयमा आवेदन बुझाउँदैनौं।",
    faq_title: "बारम्बार सोधिने प्रश्नहरू",
    faq1_q: "के सजिलो नेपाल सरकारी सेवा हो?", faq1_a: "होइन। यो स्वतन्त्र मार्गदर्शन परियोजना हो। आवश्यकता सधैं सम्बन्धित कार्यालयमा पुष्टि गर्नुहोस्।",
    faq2_q: "के यो कृत्रिम बुद्धिमत्ता हो?", faq2_a: "होइन। यसले शब्द मिलान र संरचित प्रश्न प्रयोग गर्छ। हामी यसलाई AI भनेर दाबी गर्दैनौं।",
    faq3_q: "के कागजातको सूची आधिकारिक हो?", faq3_a: "होइन। यी के सोध्ने भन्ने सामान्य सुझाव हुन्। आधिकारिक आवश्यकता फरक हुन सक्छ।",
    faq4_q: "मेरो डाटाको के हुन्छ?", faq4_a: "तपाईंको पाठ ब्राउजरमै प्रशोधन हुन्छ। सूचीमा लगाइएका चिन्ह मात्र तपाईंको यन्त्रमा सुरक्षित हुन्छन्।",
    about_title: "परियोजनाको बारेमा",
    about_p1: "सजिलो नेपालले दैनिक समस्या आउँदा अर्को कदम बुझ्न मानिसहरूलाई सहयोग गर्छ। हामी कोशी प्रदेशबाट सुरु गर्दैछौं र क्रमशः सातै प्रदेशमा विस्तार गर्ने योजना छ।",
    about_p2: "यो संस्करण स्थिर नमुना हो। प्रमाणित कार्यालय निर्देशिका र आधिकारिक स्रोत जाँचेपछि मात्र थपिनेछन्।",
    contact_title: "सम्पर्क तथा प्रतिक्रिया",
    contact_sub: "गल्ती भेट्टाउनुभयो वा सुझाव छ? यसले परियोजनाको सार्वजनिक GitHub पृष्ठमा issue खोल्छ।",
    fb_type: "प्रकार", fb_idea: "सुझाव", fb_error: "गलत जानकारी", fb_bug: "वेबसाइटको समस्या",
    fb_text: "तपाईंको सन्देश (निजी विवरण नराख्नुहोस्)", fb_send: "GitHub मा प्रतिक्रिया खोल्नुहोस्",
    footer_tag: "हरेक समस्याको अर्को कदम हुन्छ।",
    footer_disc: "स्वतन्त्र मार्गदर्शन परियोजना। सरकारी निकाय होइन। जानकारी सामान्य हो र सम्बन्धित कार्यालयमा पुष्टि गर्नुपर्छ। स्वास्थ्य आपतकालीन अवस्थामा तुरुन्त सहायता लिनुहोस्।",
    footer_ver: "संस्करण ४.० नमुना",
    dlg_title: "फेरि सुरु गर्ने?", dlg_text: "तपाईंका हालका उत्तर र सूचीको प्रगति मेटिनेछ।",
    dlg_cancel: "रद्द गर्नुहोस्", dlg_ok: "हो, फेरि सुरु गर्नुहोस्",

    err_empty: "कृपया आफ्नो समस्या लेख्नुहोस् वा तलबाट क्षेत्र छान्नुहोस्।",
    err_short: "कृपया अलि बढी लेख्नुहोस् (कम्तीमा ३ अक्षर)।",
    loading: "तपाईंको अर्को कदम तयार गर्दै…",
    detected: "शब्द मिलानबाट पहिचान: {cat}",
    kw_note: "यो साधारण शब्द मिलान हो, कृत्रिम बुद्धिमत्ता होइन।",
    not_right: "मिलेन? अर्को क्षेत्र छान्नुहोस्",
    unsure_title: "कुन क्षेत्र सबैभन्दा मिल्छ?",
    unsure_none: "तपाईंका शब्द कुनै क्षेत्रसँग मिलाउन सकिएन। तलबाट नजिकको क्षेत्र छान्नुहोस् वा फरक शब्द प्रयोग गर्नुहोस्।",
    unsure_multi: "तपाईंका शब्द एकभन्दा बढी क्षेत्रसँग मिल्छन्। कृपया एउटा छान्नुहोस्।",
    examples_label: "उदाहरण:",
    suggest_label: "सम्भावित क्षेत्र:",
    history_label: "हालका क्षेत्र:", history_clear: "इतिहास मेटाउनुहोस्", history_cleared: "इतिहास मेटाइयो।",
    q_of: "प्रश्न {n} / {total}",
    choose_one: "अगाडि बढ्न कृपया एउटा विकल्प छान्नुहोस्।",
    btn_back: "पछाडि", btn_continue: "अगाडि बढ्नुहोस्", btn_see_plan: "मेरो कार्ययोजना हेर्नुहोस्",
    btn_restart: "फेरि सुरु गर्नुहोस्", btn_close: "बन्द गर्नुहोस्",
    reset_title: "सूची रिसेट गर्ने?", reset_text: "यस सूचीका सबै चिन्ह मेटिनेछन्।", reset_ok: "हो, रिसेट गर्नुहोस्",
    plan_eyebrow: "तपाईंको कार्ययोजना",
    plan_summary: "समस्याको सारांश", plan_answers: "तपाईंका उत्तर",
    plan_steps: "सिफारिस गरिएका अर्को कदम", plan_docs: "सोध्नुपर्ने सम्भावित कागजात",
    plan_office: "कसलाई सम्पर्क गर्ने", plan_warnings: "महत्त्वपूर्ण चेतावनी",
    plan_followup: "सुझाव गरिएको अनुगमन", plan_progress: "सूचीको प्रगति",
    count_done: "पूरा: {n}", count_left: "बाँकी: {n}",
    done_all: "सूचीका सबै कुरा तयार छन्। जानुअघि कार्यालयमा आवश्यकता पुष्टि गर्नुहोस्।",
    btn_reset_check: "सूची रिसेट गर्नुहोस्", btn_print: "प्रिन्ट", btn_download: "टेक्स्टमा डाउनलोड",
    general_tag: "सामान्य मार्गदर्शन",
    source_title: "आधिकारिक स्रोत", source_pending: "प्रमाणीकरण बाँकी", source_verified: "प्रमाणित",
    source_pending_text: "यस मार्गदर्शनको लागि अहिलेसम्म प्रमाणित आधिकारिक स्रोत थपिएको छैन। सबै कुरा सम्बन्धित कार्यालयमा पुष्टि गर्नुहोस्।",
    verify_note: "यो स्वतन्त्र परियोजनाको सामान्य मार्गदर्शन हो, आधिकारिक निर्णय होइन। आवश्यकता, शुल्क र समय परिवर्तन हुन सक्छन्। सम्बन्धित कार्यालयमा पुष्टि गर्नुहोस्।",
    local_note: "तपाईंको यन्त्रमा सूचीका चिन्ह मात्र सुरक्षित हुन्छन्। कुनै परिचय विवरण भण्डारण गरिँदैन।",
    emergency: "स्वास्थ्य आपतकाल: आपतकालीन सेवा वा नजिकको स्वास्थ्य संस्थाबाट तुरुन्त सहायता लिनुहोस्। यो मार्गदर्शनको प्रतीक्षा नगर्नुहोस्।",
    toast_restored: "तपाईंको अघिल्लो प्रगति फर्काइयो।",
    toast_reset: "सूची रिसेट गरियो।",
    toast_downloaded: "योजना डाउनलोड भयो।",
    toast_printing: "प्रिन्ट विन्डो खोल्दै…",
    toast_error: "केही गडबड भयो। कृपया फेरि प्रयास गर्नुहोस्।",
    fb_empty: "कृपया पहिले छोटो सन्देश लेख्नुहोस्।",
    fb_opened: "GitHub प्रतिक्रिया पृष्ठ खोल्दै…",
    exp_title: "सजिलो नेपाल — कार्ययोजना",
    exp_date: "मिति",
    lang_toggle_label: "भाषा अंग्रेजीमा बदल्नुहोस्"
  }
};

/* ---------- Helpers ---------- */
/** Pick text from {en,ne}, [en,ne] or plain string. Never returns undefined. */
function L(v) {
  if (v == null) return "";
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v[state.lang === "ne" ? 1 : 0] || v[0] || "";
  if (typeof v === "object") return v[state.lang] || v.en || "";
  return String(v);
}

/** Translate a dictionary key, with {var} replacement. Falls back to English, then "". */
function t(key, vars) {
  let s = DICT[state.lang] && DICT[state.lang][key];
  if (s == null) s = DICT.en[key];
  if (s == null) { console.warn("Missing translation:", key); return ""; }
  if (vars) {
    for (const k in vars) s = s.split("{" + k + "}").join(String(vars[k]));
  }
  return s;
}

/** Escape text before putting it into innerHTML (blocks HTML/script injection). */
function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"'`]/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;"
  })[c]);
}

/* ---------- Safe local storage (non-sensitive data only) ---------- */
const Store = {
  data: { lang: "en", history: [], checks: {}, session: null },

  load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (!p || typeof p !== "object") return;
      if (p.lang === "en" || p.lang === "ne") this.data.lang = p.lang;
      if (Array.isArray(p.history)) {
        this.data.history = p.history.filter((x) => typeof x === "string").slice(0, 5);
      }
      if (p.checks && typeof p.checks === "object") {
        for (const k in p.checks) {
          if (Array.isArray(p.checks[k])) {
            this.data.checks[String(k).slice(0, 200)] =
              p.checks[k].filter((n) => Number.isInteger(n) && n >= 0 && n < 50);
          }
        }
      }
      if (p.session && typeof p.session === "object") this.data.session = p.session;
    } catch (e) { /* storage blocked or corrupted: continue without it */ }
  },

  save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(this.data)); }
    catch (e) { /* ignore: private mode or full storage */ }
  }
};

/* ---------- Language engine ---------- */
const I18N = {
  apply() {
    document.documentElement.lang = state.lang === "ne" ? "ne" : "en";
    document.title = t("doc_title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const text = t(el.getAttribute("data-i18n"));
      if (text) el.textContent = text;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const text = t(el.getAttribute("data-i18n-placeholder"));
      if (text) el.setAttribute("placeholder", text);
    });

    const btn = $("langToggle");
    if (btn) {
      btn.textContent = state.lang === "en" ? "नेपाली" : "English";
      btn.setAttribute("aria-label", state.lang === "en"
        ? DICT.en.lang_toggle_label : DICT.ne.lang_toggle_label);
    }
  },

  set(lang) {
    if (lang !== "en" && lang !== "ne") return;
    state.lang = lang;
    Store.data.lang = lang;
    Store.save();
    this.apply();
    if (typeof onLanguageChange === "function") onLanguageChange();
  },

  toggle() { this.set(state.lang === "en" ? "ne" : "en"); }
};

/* ===== END OF PART 1 — paste PART 2 directly below this line ===== */
/* ==========================================================
   PART 2/4: UI helpers (toast, dialog, nav, reveal) + detector
   ========================================================== */

const CATEGORIES = [
  { id: "birth", icon: "👶" },
  { id: "education", icon: "🎓" },
  { id: "agriculture", icon: "🌾" },
  { id: "health", icon: "🩺" },
  { id: "local", icon: "🏘️" },
  { id: "employment", icon: "💼" },
  { id: "social", icon: "🤝" },
  { id: "public", icon: "🏛️" },
  { id: "other", icon: "💡" }
];

function isCategory(id) { return CATEGORIES.some((c) => c.id === id); }
function catName(id) { return t("c_" + id); }

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToEl(el) {
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

/* ---------- Toasts and accessible confirm dialog ---------- */
const UI = {
  toast(message, type) {
    const region = $("toastRegion");
    if (!region || !message) return;
    const el = document.createElement("div");
    el.className = "toast toast-" + (type || "info");
    el.textContent = message; // textContent: safe from injection
    region.appendChild(el);
    while (region.children.length > 3) region.firstChild.remove();
    setTimeout(() => {
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 320);
    }, 3600);
  },

  /** Returns a Promise<boolean>. Uses dictionary keys for all text. */
  confirm(titleKey, textKey, okKey) {
    return new Promise((resolve) => {
      const dlg = $("confirmDialog");
      if (!dlg || typeof dlg.showModal !== "function") {
        resolve(window.confirm(t(textKey)));
        return;
      }
      const okBtn = $("dlgOk");
      const cancelBtn = $("dlgCancel");
      const opener = document.activeElement;

      $("dlgTitle").textContent = t(titleKey);
      $("dlgText").textContent = t(textKey);
      okBtn.textContent = t(okKey);

      let finished = false;
      const finish = (result) => {
        if (finished) return;
        finished = true;
        okBtn.removeEventListener("click", onOk);
        cancelBtn.removeEventListener("click", onCancel);
        dlg.removeEventListener("cancel", onEsc);
        dlg.removeEventListener("click", onBackdrop);
        dlg.classList.add("is-closing");
        setTimeout(() => {
          dlg.classList.remove("is-closing");
          if (dlg.open) dlg.close();
          I18N.apply(); // restore default dialog texts
          if (opener && typeof opener.focus === "function") opener.focus();
          resolve(result);
        }, prefersReducedMotion() ? 0 : 200);
      };
      const onOk = (e) => { e.preventDefault(); finish(true); };
      const onCancel = (e) => { e.preventDefault(); finish(false); };
      const onEsc = (e) => { e.preventDefault(); finish(false); };
      const onBackdrop = (e) => { if (e.target === dlg) finish(false); };

      okBtn.addEventListener("click", onOk);
      cancelBtn.addEventListener("click", onCancel);
      dlg.addEventListener("cancel", onEsc);
      dlg.addEventListener("click", onBackdrop);
      dlg.showModal();
    });
  }
};

/* ---------- Navigation (mobile menu, header, active link) ---------- */
function initNav() {
  const toggle = $("menuToggle");
  const nav = $("primaryNav");
  const header = $("siteHeader");
  if (!toggle || !nav || !header) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
      setOpen(false);
    }
  });
  window.addEventListener("resize", () => { if (window.innerWidth >= 900) setOpen(false); });

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // highlight the nav link of the section currently in view
  if ("IntersectionObserver" in window) {
    const links = {};
    nav.querySelectorAll("a[href^='#']").forEach((a) => { links[a.getAttribute("href").slice(1)] = a; });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && links[en.target.id]) {
          Object.values(links).forEach((a) => a.classList.remove("is-active"));
          links[en.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach((id) => { const s = $(id); if (s) io.observe(s); });
  }
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("is-visible");
      io.unobserve(el);
      setTimeout(() => { el.style.transitionDelay = ""; }, 1000); // keep hover snappy later
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
  els.forEach((el, i) => {
    el.style.transitionDelay = ((i % 3) * 70) + "ms";
    io.observe(el);
  });
}

/* ---------- Keyword detector (NOT artificial intelligence) ----------
   Matches English, Nepali script and romanized Nepali (mixed phrases work).
   Phrases (with a space) score 2, single words score 1.
   If two areas tie, we ask the user to choose instead of guessing. */
const KEYWORDS = {
  birth: [
    "birth", "birth certificate", "birth registration", "child registration", "janma", "janm",
    "janma darta", "newborn", "new born", "baby", "जन्म", "जन्म दर्ता", "शिशु", "नवजात", "बच्चा"
  ],
  education: [
    "scholarship", "scholarships", "chhatrabritti", "chhatravritti", "chatrabritti", "school",
    "college", "campus", "admission", "education", "study", "tuition", "student", "exam fee",
    "छात्रवृत्ति", "विद्यालय", "स्कुल", "कलेज", "क्याम्पस", "भर्ना", "शिक्षा", "पढाइ", "पढ्न", "विद्यार्थी"
  ],
  agriculture: [
    "farmer", "farmers", "farming", "agriculture", "crop", "crops", "subsidy", "anudan", "kisan",
    "kheti", "krishi", "seed", "seeds", "fertilizer", "livestock", "poultry", "goat farming",
    "कृषि", "किसान", "खेती", "बाली", "अनुदान", "बीउ", "रासायनिक मल", "पशुपालन", "कुखुरा", "बाख्रा"
  ],
  health: [
    "health", "hospital", "clinic", "doctor", "medicine", "insurance", "bima", "sick", "illness",
    "treatment", "health post", "pregnant", "pregnancy",
    "स्वास्थ्य", "अस्पताल", "बीमा", "उपचार", "औषधि", "डाक्टर", "बिरामी", "क्लिनिक", "स्वास्थ्य चौकी", "गर्भवती"
  ],
  local: [
    "road", "roads", "sadak", "water", "pani", "khanepani", "drinking water", "drain", "drainage",
    "dhal", "electricity", "bijuli", "waste", "garbage", "kachra", "phohor", "streetlight",
    "street light", "ward", "ward office", "municipality", "nagarpalika", "community", "complaint",
    "सडक", "बाटो", "खानेपानी", "पानी", "ढल", "बिजुली", "फोहोर", "बत्ती", "वडा",
    "नगरपालिका", "गाउँपालिका", "सामुदायिक", "समुदाय", "गुनासो"
  ],
  employment: [
    "job", "jobs", "employment", "rojgar", "rojgari", "training", "talim", "skill", "skills",
    "vocational", "business", "byabasaya", "vyapar", "self employment", "start a business",
    "find work", "looking for work", "cv",
    "रोजगार", "रोजगारी", "तालिम", "सीप", "व्यवसाय", "व्यापार", "काम खोज", "काम चाहिन", "स्वरोजगार", "उद्यम"
  ],
  social: [
    "allowance", "bhatta", "pension", "elderly", "senior citizen", "old age", "disability",
    "disabled", "widow", "single woman", "social security", "orphan",
    "सामाजिक सुरक्षा", "भत्ता", "पेन्सन", "ज्येष्ठ नागरिक", "वृद्ध", "अपाङ्ग", "अपांग", "विधवा", "एकल महिला", "अनाथ"
  ],
  public: [
    "certificate", "recommendation", "recommendation letter", "sifaris", "license", "licence",
    "passport", "marriage", "marriage registration", "citizenship", "nagarikta", "permit",
    "government office", "public service",
    "सिफारिस", "प्रमाणपत्र", "लाइसेन्स", "पासपोर्ट", "विवाह", "विवाह दर्ता", "नागरिकता", "अनुमति", "सरकारी कार्यालय"
  ]
};

const Detector = {
  normalize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[।|.,!?;:()"'\-\/\\\[\]{}<>@#$%^&*_+=~`]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  },

  matches(text, kw) {
    if (/[a-z]/.test(kw)) {
      const safe = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      // short latin words must match whole words ("pani" must not match "panic")
      const re = kw.length <= 5
        ? new RegExp("(^|\\s)" + safe + "(\\s|$)")
        : new RegExp("(^|\\s)" + safe);
      return re.test(text);
    }
    return text.indexOf(kw) !== -1; // Nepali script: substring match
  },

  scores(raw) {
    const text = this.normalize(raw);
    const out = [];
    if (text.length < 2) return out;
    for (const id in KEYWORDS) {
      let score = 0;
      KEYWORDS[id].forEach((kw) => {
        if (this.matches(text, kw)) score += kw.indexOf(" ") !== -1 ? 2 : 1;
      });
      if (score > 0) out.push({ id: id, score: score });
    }
    out.sort((a, b) => b.score - a.score);
    return out;
  },

  /** status: "match" (one clear winner) | "ambiguous" (tie) | "none" */
  detect(raw) {
    const s = this.scores(raw);
    if (!s.length) return { status: "none", candidates: [] };
    if (s.length === 1 || s[0].score > s[1].score) {
      return { status: "match", category: s[0].id, candidates: s.slice(0, 3).map((x) => x.id) };
    }
    const tied = s.filter((x) => x.score === s[0].score).slice(0, 3).map((x) => x.id);
    return { status: "ambiguous", candidates: tied };
  },

  /** Up to 3 category suggestions while typing. */
  live(raw) {
    return this.scores(raw).slice(0, 3).map((x) => x.id);
  }
};

/* ===== END OF PART 2 — paste PART 3 directly below this line ===== */
/* ==========================================================
   PART 3/4: workflow questions (EN + NE) and action-plan builder
   ========================================================== */

const B = (en, ne) => ({ en: en, ne: ne });
const O = (id, en, ne) => ({ id: id, en: en, ne: ne });
const Q = (id, q, short, options, when) => ({ id: id, q: q, short: short, options: options, when: when || null });

const YES = O("yes", "Yes", "हो");
const NO = O("no", "No", "होइन");
const UNSURE = O("unsure", "Not sure", "निश्चित छैन");

/* ---------- Questions. A question with `when` only appears if its condition is true ---------- */
const WORKFLOWS = {
  birth: {
    title: B("Birth registration guidance", "जन्म दर्ता मार्गदर्शन"),
    questions: [
      Q("place", B("Where did the birth take place?", "जन्म कहाँ भएको थियो?"), B("Place of birth", "जन्म भएको ठाउँ"), [
        O("hospital", "Hospital or health facility", "अस्पताल वा स्वास्थ्य संस्था"),
        O("home", "At home", "घरमा"),
        O("other", "Somewhere else", "अन्य ठाउँमा")
      ]),
      Q("helper", B("Was a health worker or other trained person present?", "स्वास्थ्यकर्मी वा तालिमप्राप्त व्यक्ति उपस्थित हुनुहुन्थ्यो?"), B("Trained person present", "तालिमप्राप्त व्यक्तिको उपस्थिति"),
        [YES, NO, UNSURE], (a) => a.place === "home"),
      Q("timing", B("How long ago did the birth happen?", "जन्म भएको कति समय भयो?"), B("Time since birth", "जन्म भएको समय"), [
        O("recent", "Recently (within about a month)", "हालै (करिब एक महिनाभित्र)"),
        O("later", "More than a month ago", "एक महिनाभन्दा बढी भयो"),
        UNSURE
      ]),
      Q("evidence", B("Do you have any supporting record or proof of the birth?", "जन्मको कुनै सहायक अभिलेख वा प्रमाण छ?"), B("Proof available", "उपलब्ध प्रमाण"), [
        O("record", "A hospital or health-worker record", "अस्पताल वा स्वास्थ्यकर्मीको अभिलेख"),
        O("other", "Some other proof", "अन्य कुनै प्रमाण"),
        O("none", "None or not sure", "छैन वा निश्चित छैन")
      ])
    ]
  },

  education: {
    title: B("Education and scholarship guidance", "शिक्षा तथा छात्रवृत्ति मार्गदर्शन"),
    questions: [
      Q("level", B("What level of education is this about?", "यो कुन तहको शिक्षासँग सम्बन्धित हो?"), B("Level", "तह"), [
        O("school", "School", "विद्यालय"),
        O("college", "College or university", "कलेज वा विश्वविद्यालय"),
        O("other", "Other training or course", "अन्य तालिम वा कोर्स")
      ]),
      Q("need", B("What do you need?", "तपाईंलाई के चाहिन्छ?"), B("Need", "आवश्यकता"), [
        O("scholarship", "A scholarship", "छात्रवृत्ति"),
        O("admission", "Admission", "भर्ना"),
        O("costs", "Help with education costs", "शैक्षिक खर्चमा सहयोग")
      ]),
      Q("schol", B("What kind of scholarship are you looking for?", "कस्तो छात्रवृत्ति खोज्दै हुनुहुन्छ?"), B("Scholarship type", "छात्रवृत्तिको प्रकार"), [
        O("merit", "Based on results", "नतिजाको आधारमा"),
        O("need", "Based on financial need", "आर्थिक आवश्यकताको आधारमा"),
        O("group", "For a specific group or area", "विशेष समूह वा क्षेत्रका लागि"),
        UNSURE
      ], (a) => a.need === "scholarship"),
      Q("ready", B("Do you have your latest academic records?", "तपाईंसँग पछिल्लो शैक्षिक अभिलेख छ?"), B("Academic records", "शैक्षिक अभिलेख"), [
        O("yes", "Yes", "छ"), O("some", "Some of them", "केही छन्"), O("no", "No", "छैन")
      ])
    ]
  },

  agriculture: {
    title: B("Agriculture support guidance", "कृषि सहयोग मार्गदर्शन"),
    questions: [
      Q("activity", B("Which farming activity is this about?", "यो कुन कृषि गतिविधिसँग सम्बन्धित हो?"), B("Activity", "गतिविधि"), [
        O("crops", "Growing crops", "बाली लगाउने"),
        O("livestock", "Livestock or poultry", "पशुपन्छी पालन"),
        O("other", "Something else", "अन्य")
      ]),
      Q("support", B("What support do you need?", "तपाईंलाई कस्तो सहयोग चाहिन्छ?"), B("Support needed", "आवश्यक सहयोग"), [
        O("subsidy", "Subsidy or grant information", "अनुदानको जानकारी"),
        O("training", "Training", "तालिम"),
        O("advice", "Technical advice for a problem", "समस्याबारे प्राविधिक सल्लाह")
      ]),
      Q("applicant", B("Are you applying as an individual or as a group?", "तपाईं व्यक्तिगत रूपमा कि समूहको रूपमा आवेदन दिँदै हुनुहुन्छ?"), B("Applicant", "आवेदक"), [
        O("individual", "Individual farmer", "व्यक्तिगत किसान"),
        O("group", "Farmer group or cooperative", "किसान समूह वा सहकारी")
      ]),
      Q("known", B("Have you seen an official announcement for a programme?", "के तपाईंले कुनै कार्यक्रमको आधिकारिक सूचना देख्नुभएको छ?"), B("Programme announcement", "कार्यक्रमको सूचना"),
        [YES, NO], (a) => a.support === "subsidy")
    ]
  },

  health: {
    title: B("Healthcare access guidance", "स्वास्थ्य सेवा पहुँच मार्गदर्शन"),
    questions: [
      Q("urgent", B("Is this urgent right now?", "के यो अहिले नै जरुरी छ?"), B("Urgency", "जरुरीपन"), [
        O("yes", "Yes, it is urgent", "हो, जरुरी छ"),
        O("no", "No, not urgent", "होइन, जरुरी छैन")
      ]),
      Q("service", B("What do you need?", "तपाईंलाई के चाहिन्छ?"), B("Need", "आवश्यकता"), [
        O("facility", "Find a health facility", "स्वास्थ्य संस्था खोज्न"),
        O("insurance", "Health insurance information", "स्वास्थ्य बीमाको जानकारी"),
        O("public", "Public health services (check-ups, vaccination)", "सार्वजनिक स्वास्थ्य सेवा (जाँच, खोप)")
      ]),
      Q("who", B("Who is this for?", "यो कसका लागि हो?"), B("For", "कसका लागि"), [
        O("self", "Myself", "मेरो लागि"),
        O("child", "A child", "बालबालिकाको लागि"),
        O("older", "An older person", "वृद्ध व्यक्तिको लागि")
      ])
    ]
  },

  local: {
    title: B("Local community problem guidance", "स्थानीय सामुदायिक समस्या मार्गदर्शन"),
    questions: [
      Q("issue", B("What kind of problem is it?", "कस्तो समस्या हो?"), B("Problem", "समस्या"), [
        O("road", "Road or streetlight", "सडक वा सडक बत्ती"),
        O("water", "Drinking water", "खानेपानी"),
        O("drain", "Drainage", "ढल"),
        O("electric", "Electricity", "बिजुली"),
        O("waste", "Waste management", "फोहोरमैला व्यवस्थापन"),
        O("other", "Another community problem", "अन्य सामुदायिक समस्या")
      ]),
      Q("scope", B("Who is affected?", "कसलाई असर परेको छ?"), B("Who is affected", "प्रभावित को"), [
        O("self", "Only me or my household", "म वा मेरो परिवार मात्र"),
        O("area", "My neighbourhood", "मेरो टोल/छिमेक"),
        O("wide", "A wider area", "फराकिलो क्षेत्र")
      ]),
      Q("reported", B("Have you already reported it?", "के तपाईंले पहिले नै उजुरी गर्नुभएको छ?"), B("Already reported", "पहिले उजुरी"), [
        O("none", "No, not yet", "छैन, अहिलेसम्म गरेको छैन"),
        O("noreply", "Yes, but no reply", "गरेको छु, तर जवाफ आएन"),
        O("progress", "Yes, it is in progress", "गरेको छु, काम हुँदैछ")
      ])
    ]
  },

  employment: {
    title: B("Employment and skills guidance", "रोजगारी तथा सीप मार्गदर्शन"),
    questions: [
      Q("goal", B("What are you looking for?", "तपाईं के खोज्दै हुनुहुन्छ?"), B("Goal", "लक्ष्य"), [
        O("job", "Job opportunities", "रोजगारीको अवसर"),
        O("training", "Skill training", "सीप तालिम"),
        O("self", "Self-employment", "स्वरोजगार"),
        O("business", "Small business guidance", "सानो व्यवसायको मार्गदर्शन")
      ]),
      Q("exp", B("How much work experience do you have?", "तपाईंसँग कति कार्य अनुभव छ?"), B("Experience", "अनुभव"), [
        O("none", "None yet", "अहिलेसम्म छैन"),
        O("some", "Some experience", "केही अनुभव छ"),
        O("lots", "Experienced", "अनुभवी")
      ], (a) => a.goal === "job"),
      Q("field", B("Do you already know which skill you want?", "तपाईंले कुन सीप चाहनुहुन्छ भन्ने थाहा छ?"), B("Skill chosen", "सीप छनोट"),
        [YES, NO], (a) => a.goal === "training"),
      Q("stage", B("Where are you with your idea?", "तपाईंको विचार कुन चरणमा छ?"), B("Stage", "चरण"), [
        O("idea", "Only an idea so far", "अहिलेसम्म विचार मात्र"),
        O("started", "Already started", "सुरु गरिसकेको")
      ], (a) => a.goal === "self" || a.goal === "business")
    ]
  },

  social: {
    title: B("Social support guidance", "सामाजिक सहयोग मार्गदर्शन"),
    questions: [
      Q("need", B("What kind of support are you asking about?", "कस्तो सहयोगबारे सोध्दै हुनुहुन्छ?"), B("Support type", "सहयोगको प्रकार"), [
        O("senior", "Support for senior citizens", "ज्येष्ठ नागरिक सहयोग"),
        O("disability", "Disability support", "अपाङ्गता सहयोग"),
        O("single", "Support for single women or widows", "एकल महिला वा विधवा सहयोग"),
        O("unsure", "Not sure which applies", "कुन लागू हुन्छ निश्चित छैन")
      ]),
      Q("for", B("Who is this for?", "यो कसका लागि हो?"), B("For", "कसका लागि"), [
        O("self", "Myself", "मेरो लागि"),
        O("family", "A family member", "परिवारको सदस्यका लागि")
      ]),
      Q("registered", B("Are you already registered with your ward?", "के तपाईं वडामा पहिले नै दर्ता हुनुहुन्छ?"), B("Registered at ward", "वडामा दर्ता"),
        [YES, NO, UNSURE])
    ]
  },

  public: {
    title: B("Public services guidance", "सार्वजनिक सेवा मार्गदर्शन"),
    questions: [
      Q("type", B("What do you need?", "तपाईंलाई के चाहिन्छ?"), B("Need", "आवश्यकता"), [
        O("cert", "A certificate or recommendation letter", "प्रमाणपत्र वा सिफारिस पत्र"),
        O("permit", "A licence or permit", "इजाजतपत्र वा अनुमति"),
        O("other", "Another office service", "अन्य कार्यालय सेवा")
      ]),
      Q("who", B("Who is the request for?", "अनुरोध कसका लागि हो?"), B("For", "कसका लागि"), [
        O("self", "Myself", "मेरो लागि"),
        O("family", "A family member", "परिवारको सदस्यका लागि")
      ]),
      Q("know", B("Do you know which office handles it?", "कुन कार्यालयले हेर्छ थाहा छ?"), B("Office known", "कार्यालय थाहा"),
        [YES, NO])
    ]
  },

  other: {
    title: B("General problem guidance", "सामान्य समस्या मार्गदर्शन"),
    questions: [
      Q("type", B("What best describes your situation?", "तपाईंको अवस्था कुन कुरासँग सबैभन्दा मिल्छ?"), B("Situation", "अवस्था"), [
        O("office", "I need to know which office to go to", "कुन कार्यालय जाने भन्ने जान्नुपर्छ"),
        O("complaint", "I have a problem with a service", "कुनै सेवामा समस्या छ"),
        O("info", "I need some information", "मलाई केही जानकारी चाहिन्छ"),
        O("unsure", "I am not sure", "निश्चित छैन")
      ]),
      Q("know", B("Do you know which office is responsible?", "जिम्मेवार कार्यालय थाहा छ?"), B("Office known", "कार्यालय थाहा"),
        [YES, NO])
    ]
  }
};

/* ---------- Question helpers ---------- */
function visibleQuestions(cat, answers) {
  const wf = WORKFLOWS[cat];
  return wf ? wf.questions.filter((q) => !q.when || q.when(answers)) : [];
}

function pruneAnswers(cat, answers) {
  let changed = true;
  while (changed) {
    changed = false;
    const visible = visibleQuestions(cat, answers).map((q) => q.id);
    Object.keys(answers).forEach((k) => {
      if (visible.indexOf(k) === -1) { delete answers[k]; changed = true; }
    });
  }
}

function findOption(cat, qid, optId) {
  const wf = WORKFLOWS[cat];
  if (!wf) return null;
  const q = wf.questions.find((x) => x.id === qid);
  return q ? (q.options.find((o) => o.id === optId) || null) : null;
}

/** Only keeps answers that really exist in the question data (protects against tampered storage). */
function sanitizeAnswers(cat, raw) {
  const clean = {};
  if (!raw || typeof raw !== "object" || !WORKFLOWS[cat]) return clean;
  WORKFLOWS[cat].questions.forEach((q) => {
    if (typeof raw[q.id] === "string" && findOption(cat, q.id, raw[q.id])) clean[q.id] = raw[q.id];
  });
  pruneAnswers(cat, clean);
  return clean;
}

/* ---------- Action-plan builder ----------
   Every plan is generated from the user's answers. Nothing is invented:
   steps tell the user what to ASK or PREPARE, not fake official rules. */
const P = () => ({ summary: null, steps: [], docs: [], office: null, warnings: [], followups: [] });

const PLANS = {
  birth(a) {
    const p = P();
    p.summary = B("You want to register a birth. The steps depend on where and when it happened.", "तपाईं जन्म दर्ता गर्न चाहनुहुन्छ। कदमहरू जन्म कहाँ र कहिले भएको हो भन्नेमा भर पर्छन्।");
    p.steps.push(B("Contact your ward office or the local registration office that handles vital events.", "आफ्नो वडा कार्यालय वा घटना दर्ता हेर्ने स्थानीय कार्यालयमा सम्पर्क गर्नुहोस्।"));
    p.steps.push(B("Tell them clearly where and roughly when the birth took place.", "जन्म कहाँ र करिब कहिले भएको हो स्पष्ट बताउनुहोस्।"));
    if (a.place === "hospital") p.steps.push(B("Ask the hospital for its birth record and ask the ward office whether they need it.", "अस्पतालसँग जन्म अभिलेख माग्नुहोस् र वडा कार्यालयलाई यो चाहिन्छ कि सोध्नुहोस्।"));
    if (a.place === "home") p.steps.push(B("Ask what local confirmation is accepted for a birth at home.", "घरमा भएको जन्मको लागि कस्तो स्थानीय पुष्टि मान्य हुन्छ सोध्नुहोस्।"));
    if (a.place === "other") p.steps.push(B("Explain the circumstances and ask which office handles registration for that place.", "परिस्थिति बताउनुहोस् र त्यो ठाउँको दर्ता कुन कार्यालयले हेर्छ सोध्नुहोस्।"));
    if (a.timing === "later" || a.timing === "unsure") p.steps.push(B("Ask whether a late-registration process applies and what extra steps it needs.", "ढिलो दर्ताको प्रक्रिया लागू हुन्छ कि र थप कदम के छन् सोध्नुहोस्।"));
    p.steps.push(B("Ask about fees, processing time and how to collect the certificate before you go.", "जानुअघि शुल्क, प्रक्रिया लाग्ने समय र प्रमाणपत्र कसरी लिने सोध्नुहोस्।"));

    p.docs.push(B("Identity documents of the parent or informant (ask which are accepted)", "आमाबुबा वा सूचना दिने व्यक्तिको परिचय कागजात (कुन मान्य छ सोध्नुहोस्)"));
    if (a.place === "hospital" || a.evidence === "record") p.docs.push(B("Hospital or health-worker birth record, if you have it", "अस्पताल वा स्वास्थ्यकर्मीको जन्म अभिलेख, भएमा"));
    if (a.place === "home") p.docs.push(B("Any written confirmation about the birth (ask what is accepted)", "जन्मबारे कुनै लिखित पुष्टि (के मान्य हुन्छ सोध्नुहोस्)"));
    if (a.timing === "later" || a.timing === "unsure") p.docs.push(B("Any record showing the child's birth date or age (ask what is accepted)", "बच्चाको जन्म मिति वा उमेर देखाउने अभिलेख (के मान्य हुन्छ सोध्नुहोस्)"));
    if (a.evidence === "other") p.docs.push(B("The other proof you mentioned (ask if it is accepted)", "तपाईंले भनेको अन्य प्रमाण (मान्य हुन्छ कि सोध्नुहोस्)"));
    p.docs.push(B("Application form or written request (ask if required)", "आवेदन फाराम वा लिखित अनुरोध (आवश्यक छ कि सोध्नुहोस्)"));

    p.office = B("Your ward office or local registration office", "आफ्नो वडा कार्यालय वा स्थानीय दर्ता कार्यालय");
    p.warnings.push(B("Rules and deadlines can change. Confirm the current process before you travel.", "नियम र समयसीमा परिवर्तन हुन सक्छन्। यात्रा गर्नुअघि हालको प्रक्रिया पुष्टि गर्नुहोस्।"));
    if (a.timing === "later") p.warnings.push(B("Late registration may need extra steps. Ask for an official receipt for any fee you pay.", "ढिलो दर्तामा थप कदम चाहिन सक्छ। तिरेको कुनै पनि शुल्कको आधिकारिक रसिद माग्नुहोस्।"));
    p.followups.push(B("Write down the date of your visit and the name of the office.", "भ्रमणको मिति र कार्यालयको नाम लेखेर राख्नुहोस्।"));
    p.followups.push(B("If you are asked to return, ask exactly which documents are missing.", "फर्केर आउन भनिएमा कुन कागजात बाँकी छ ठ्याक्कै सोध्नुहोस्।"));
    return p;
  },

  education(a) {
    const p = P();
    p.summary = B("You are looking for education support. The steps below match what you need.", "तपाईं शैक्षिक सहयोग खोज्दै हुनुहुन्छ। तलका कदम तपाईंको आवश्यकतासँग मिल्छन्।");
    if (a.need === "scholarship") {
      p.steps.push(B("Ask your school, college or local education office which scholarships are open now.", "आफ्नो विद्यालय, कलेज वा स्थानीय शिक्षा कार्यालयसँग अहिले खुला छात्रवृत्ति कुन छन् सोध्नुहोस्।"));
      p.steps.push(B("Ask who is eligible, the application period and the selection rules.", "को योग्य हुन्छ, आवेदन अवधि र छनोट नियम सोध्नुहोस्।"));
      if (a.schol === "need") p.steps.push(B("Ask what proof of financial need, if any, is accepted.", "आर्थिक आवश्यकताको कस्तो प्रमाण, भए, मान्य हुन्छ सोध्नुहोस्।"));
      if (a.schol === "merit") p.steps.push(B("Keep your latest results ready and ask what minimum results are needed.", "पछिल्लो नतिजा तयार राख्नुहोस् र न्यूनतम नतिजा कति चाहिन्छ सोध्नुहोस्।"));
      if (a.schol === "group") p.steps.push(B("Ask how the eligible group or area is defined.", "योग्य समूह वा क्षेत्र कसरी परिभाषित छ सोध्नुहोस्।"));
      p.steps.push(B("Apply only through an official channel announced by the institution or government.", "संस्था वा सरकारले घोषणा गरेको आधिकारिक माध्यमबाट मात्र आवेदन दिनुहोस्।"));
    } else if (a.need === "admission") {
      p.steps.push(B("Contact the school or college and ask about the admission period and requirements.", "विद्यालय वा कलेजमा सम्पर्क गरी भर्ना अवधि र आवश्यकता सोध्नुहोस्।"));
      p.steps.push(B("Ask whether entrance tests, interviews or prior results are needed.", "प्रवेश परीक्षा, अन्तर्वार्ता वा अघिल्लो नतिजा चाहिन्छ कि सोध्नुहोस्।"));
    } else {
      p.steps.push(B("Ask the institution's office whether fee waivers or student support exist.", "शुल्क छुट वा विद्यार्थी सहयोग छ कि संस्थाको कार्यालयमा सोध्नुहोस्।"));
      p.steps.push(B("Ask your local government's education section whether any local support exists.", "स्थानीय सरकारको शिक्षा शाखामा स्थानीय सहयोग छ कि सोध्नुहोस्।"));
    }
    if (a.ready === "no") p.steps.push(B("Ask your previous institution how to request copies of your academic records.", "अघिल्लो संस्थासँग शैक्षिक अभिलेखको प्रतिलिपि कसरी माग्ने सोध्नुहोस्।"));
    p.steps.push(B("Note all deadlines and set a reminder.", "सबै समयसीमा टिपोट गरी सम्झना (रिमाइन्डर) राख्नुहोस्।"));

    if (a.ready !== "no") p.docs.push(B("Latest academic results or certificates", "पछिल्लो शैक्षिक नतिजा वा प्रमाणपत्र"));
    else p.docs.push(B("Copies of academic records (ask how to obtain them)", "शैक्षिक अभिलेखको प्रतिलिपि (कसरी पाउने सोध्नुहोस्)"));
    p.docs.push(B("Application form (ask where to get it)", "आवेदन फाराम (कहाँ पाइन्छ सोध्नुहोस्)"));
    if (a.schol === "need") p.docs.push(B("Proof of family circumstances (ask exactly what is accepted)", "पारिवारिक अवस्थाको प्रमाण (ठ्याक्कै के मान्य हुन्छ सोध्नुहोस्)"));
    p.docs.push(B("Identity proof accepted by the office (ask which)", "कार्यालयले मान्ने परिचय प्रमाण (कुन सोध्नुहोस्)"));

    p.office = a.level === "school"
      ? B("Your school administration or local government education section", "आफ्नो विद्यालय प्रशासन वा स्थानीय सरकारको शिक्षा शाखा")
      : B("Your college or campus administration, or the relevant education office", "आफ्नो कलेज वा क्याम्पस प्रशासन, वा सम्बन्धित शिक्षा कार्यालय");
    p.warnings.push(B("Be careful of anyone who asks for money to guarantee a scholarship or admission.", "छात्रवृत्ति वा भर्ना पक्का गरिदिन्छु भनेर पैसा माग्नेसँग सतर्क रहनुहोस्।"));
    p.warnings.push(B("Deadlines can be short. Check them early.", "समयसीमा छोटो हुन सक्छ। चाँडै जाँच गर्नुहोस्।"));
    p.followups.push(B("Ask when and how results will be announced.", "नतिजा कहिले र कसरी घोषणा हुन्छ सोध्नुहोस्।"));
    p.followups.push(B("Keep copies of everything you submit.", "बुझाएका सबै कागजातको प्रतिलिपि राख्नुहोस्।"));
    return p;
  },

  agriculture(a) {
    const p = P();
    p.summary = B("You need agriculture support. The steps depend on your activity and the kind of help.", "तपाईंलाई कृषि सहयोग चाहिएको छ। कदमहरू तपाईंको गतिविधि र सहयोगको प्रकारमा भर पर्छन्।");
    p.steps.push(B("Describe your farming activity clearly: what you grow or raise and roughly how much.", "के उब्जाउनुहुन्छ वा पाल्नुहुन्छ र करिब कति, आफ्नो कृषि गतिविधि स्पष्ट बताउनुहोस्।"));
    p.steps.push(a.activity === "livestock"
      ? B("Contact your local livestock service section or veterinary office.", "स्थानीय पशु सेवा शाखा वा पशु चिकित्सा कार्यालयमा सम्पर्क गर्नुहोस्।")
      : B("Contact your local agriculture section or agriculture knowledge centre.", "स्थानीय कृषि शाखा वा कृषि ज्ञान केन्द्रमा सम्पर्क गर्नुहोस्।"));
    if (a.support === "subsidy") {
      p.steps.push(B("Ask which programmes are open now, who can apply and the deadline.", "अहिले कुन कार्यक्रम खुला छन्, को आवेदन दिन सक्छ र समयसीमा के हो सोध्नुहोस्।"));
      p.steps.push(a.known === "yes"
        ? B("Bring the announcement you saw and ask the office to confirm it is genuine.", "तपाईंले देखेको सूचना लानुहोस् र साँचो हो कि कार्यालयसँग पुष्टि गर्नुहोस्।")
        : B("Ask how programme announcements are published so you can follow them.", "कार्यक्रमका सूचना कसरी प्रकाशित हुन्छन् सोध्नुहोस् ताकि पछ्याउन सक्नुहोस्।"));
    }
    if (a.support === "training") p.steps.push(B("Ask about upcoming training, who can join and whether there is a cost.", "आउँदो तालिम, को सहभागी हुन सक्छ र खर्च छ कि सोध्नुहोस्।"));
    if (a.support === "advice") {
      p.steps.push(a.activity === "livestock"
        ? B("Note the animal's symptoms and when they started before you contact the office.", "कार्यालयमा सम्पर्क गर्नुअघि पशुपन्छीका लक्षण र कहिलेदेखि सुरु भयो टिपोट गर्नुहोस्।")
        : B("Note what the problem looks like on the plants and when it started.", "बिरुवामा समस्या कस्तो देखिन्छ र कहिलेदेखि सुरु भयो टिपोट गर्नुहोस्।"));
      p.steps.push(B("Ask which technician or office can advise you.", "कुन प्राविधिक वा कार्यालयले सल्लाह दिन सक्छ सोध्नुहोस्।"));
    }
    if (a.applicant === "group") p.steps.push(B("Ask whether your group or cooperative must be registered and what papers it needs.", "तपाईंको समूह वा सहकारी दर्ता हुनुपर्छ कि र कुन कागजात चाहिन्छ सोध्नुहोस्।"));

    p.docs.push(B("A short written description of your farming activity", "आफ्नो कृषि गतिविधिको छोटो लिखित विवरण"));
    p.docs.push(a.applicant === "group"
      ? B("Group or cooperative registration papers (ask which)", "समूह वा सहकारी दर्ताका कागजात (कुन सोध्नुहोस्)")
      : B("Proof of farming or land use, if needed (ask what is accepted)", "खेती वा जमिन प्रयोगको प्रमाण, आवश्यक भए (के मान्य हुन्छ सोध्नुहोस्)"));
    if (a.support === "subsidy") p.docs.push(B("Official programme notice and its conditions", "कार्यक्रमको आधिकारिक सूचना र सर्त"));
    p.docs.push(B("Application form (ask where to get it)", "आवेदन फाराम (कहाँ पाइन्छ सोध्नुहोस्)"));

    p.office = a.activity === "livestock"
      ? B("Local livestock service section or veterinary office", "स्थानीय पशु सेवा शाखा वा पशु चिकित्सा कार्यालय")
      : B("Local agriculture section or agriculture knowledge centre", "स्थानीय कृषि शाखा वा कृषि ज्ञान केन्द्र");
    p.warnings.push(B("Verify any subsidy announcement before paying a fee or sharing documents.", "शुल्क तिर्नु वा कागजात दिनुअघि कुनै पनि अनुदान सूचना प्रमाणित गर्नुहोस्।"));
    if (a.activity === "livestock" && a.support === "advice") p.warnings.push(B("If an animal is seriously ill, contact veterinary help immediately.", "पशुपन्छी गम्भीर बिरामी भए तुरुन्त पशु चिकित्सकसँग सम्पर्क गर्नुहोस्।"));
    p.followups.push(B("Write down the officer's name and the date you spoke.", "अधिकृतको नाम र कुरा गरेको मिति लेख्नुहोस्।"));
    p.followups.push(B("If you miss a deadline, ask about the next programme cycle.", "समयसीमा छुटे अर्को कार्यक्रम चक्रबारे सोध्नुहोस्।"));
    return p;
  },

  health(a) {
    const p = P();
    p.summary = B("You need help with a health matter. This is general guidance only and cannot diagnose or advise treatment.", "तपाईंलाई स्वास्थ्यसम्बन्धी सहयोग चाहिएको छ। यो सामान्य मार्गदर्शन मात्र हो, निदान वा उपचार सल्लाह होइन।");
    if (a.urgent === "yes") p.steps.push(B("Seek immediate help now: contact emergency services or go to the nearest health facility.", "अहिले नै तुरुन्त सहायता लिनुहोस्: आपतकालीन सेवामा सम्पर्क गर्नुहोस् वा नजिकको स्वास्थ्य संस्थामा जानुहोस्।"));
    if (a.service === "facility") {
      p.steps.push(B("Ask your ward office or neighbours which health post or hospital serves your area.", "तपाईंको क्षेत्रमा कुन स्वास्थ्य चौकी वा अस्पताल सेवा दिन्छ वडा कार्यालय वा छिमेकीसँग सोध्नुहोस्।"));
      p.steps.push(B("Call or visit the facility to ask about services, opening hours and costs.", "सेवा, खुल्ने समय र खर्चबारे सोध्न संस्थामा फोन गर्नुहोस् वा जानुहोस्।"));
    }
    if (a.service === "insurance") {
      p.steps.push(B("Ask the official health insurance office or a facility's insurance desk how enrolment works.", "सदस्यता कसरी हुन्छ भनेर आधिकारिक स्वास्थ्य बीमा कार्यालय वा संस्थाको बीमा डेस्कमा सोध्नुहोस्।"));
      p.steps.push(B("Ask what is covered and how to confirm your membership.", "के समेटिन्छ र आफ्नो सदस्यता कसरी पुष्टि गर्ने सोध्नुहोस्।"));
    }
    if (a.service === "public") p.steps.push(B("Ask your nearest health post or municipality health section which public services are available.", "नजिकको स्वास्थ्य चौकी वा नगरपालिकाको स्वास्थ्य शाखामा कुन सार्वजनिक सेवा उपलब्ध छन् सोध्नुहोस्।"));
    if (a.who === "child") p.steps.push(B("For a child, ask about child health services and vaccination schedules.", "बालबालिकाका लागि बाल स्वास्थ्य सेवा र खोप तालिकाबारे सोध्नुहोस्।"));
    if (a.who === "older") p.steps.push(B("For an older person, ask about services for senior citizens.", "वृद्ध व्यक्तिका लागि ज्येष्ठ नागरिक सेवाबारे सोध्नुहोस्।"));

    p.docs.push(B("Previous health records or prescriptions, if you have them", "अघिल्ला स्वास्थ्य अभिलेख वा प्रिस्क्रिप्सन, भएमा"));
    p.docs.push(B("Identity proof accepted by the facility (ask which)", "संस्थाले मान्ने परिचय प्रमाण (कुन सोध्नुहोस्)"));
    if (a.service === "insurance") p.docs.push(B("Insurance membership details, if already enrolled (ask what is needed)", "बीमामा आबद्ध भइसकेको भए सदस्यता विवरण (के चाहिन्छ सोध्नुहोस्)"));
    if (a.who === "child") p.docs.push(B("The child's health or vaccination card, if you have one", "बच्चाको स्वास्थ्य वा खोप कार्ड, भएमा"));

    p.office = a.service === "insurance"
      ? B("Official health insurance office or a facility's insurance desk", "आधिकारिक स्वास्थ्य बीमा कार्यालय वा संस्थाको बीमा डेस्क")
      : B("Nearest health post, public hospital or municipality health section", "नजिकको स्वास्थ्य चौकी, सरकारी अस्पताल वा नगरपालिकाको स्वास्थ्य शाखा");
    p.warnings.push(B("This guidance cannot diagnose or recommend treatment. Ask a qualified health worker.", "यो मार्गदर्शनले निदान वा उपचार सिफारिस गर्न सक्दैन। योग्य स्वास्थ्यकर्मीसँग सोध्नुहोस्।"));
    p.warnings.push(B("Avoid paying for unverified cures or insurance offers.", "अप्रमाणित उपचार वा बीमा प्रस्तावका लागि पैसा तिर्नबाट जोगिनुहोस्।"));
    p.followups.push(B("Write down the opening hours and contact method you were given.", "दिइएको खुल्ने समय र सम्पर्क माध्यम लेख्नुहोस्।"));
    p.followups.push(B("If symptoms get worse, seek help immediately.", "लक्षण बढे तुरुन्त सहायता लिनुहोस्।"));
    return p;
  },

  local(a) {
    const p = P();
    p.summary = B("You want to report a local problem. A clear written report makes follow-up easier.", "तपाईं स्थानीय समस्या उजुरी गर्न चाहनुहुन्छ। स्पष्ट लिखित विवरणले अनुगमन सजिलो बनाउँछ।");
    p.steps.push(B("Write a short description: what the problem is, where it is and since when.", "समस्या के हो, कहाँ छ र कहिलेदेखि छ भन्ने छोटो विवरण लेख्नुहोस्।"));
    p.steps.push(B("Note the location and dates. Take photos only if it is safe.", "स्थान र मिति टिपोट गर्नुहोस्। सुरक्षित भए मात्र फोटो लिनुहोस्।"));
    p.steps.push(B("Contact your ward office, the first level of local government, and explain the problem.", "स्थानीय सरकारको पहिलो तह वडा कार्यालयमा सम्पर्क गरी समस्या बताउनुहोस्।"));
    if (a.issue === "water") p.steps.push(B("Ask which drinking-water office or user committee handles your area.", "तपाईंको क्षेत्र कुन खानेपानी कार्यालय वा उपभोक्ता समितिले हेर्छ सोध्नुहोस्।"));
    if (a.issue === "electric") p.steps.push(B("Ask which electricity service office handles your area.", "तपाईंको क्षेत्र कुन विद्युत सेवा कार्यालयले हेर्छ सोध्नुहोस्।"));
    if (a.issue === "waste") p.steps.push(B("Ask the municipality's sanitation section about waste collection.", "फोहोर संकलनबारे नगरपालिकाको सरसफाइ शाखामा सोध्नुहोस्।"));
    if (a.issue === "road" || a.issue === "drain") p.steps.push(B("Ask which technical or infrastructure section of the municipality handles it.", "यो नगरपालिकाको कुन प्राविधिक वा पूर्वाधार शाखाले हेर्छ सोध्नुहोस्।"));
    if (a.scope === "area" || a.scope === "wide") p.steps.push(B("Ask neighbours to support the same request. A joint written request can be easier to follow up.", "छिमेकीलाई उही अनुरोधमा साथ दिन भन्नुहोस्। संयुक्त लिखित अनुरोधको अनुगमन सजिलो हुन सक्छ।"));
    if (a.reported === "none") p.steps.push(B("Ask for a complaint registration or written acknowledgement.", "उजुरी दर्ता वा लिखित प्राप्ति प्रमाण माग्नुहोस्।"));
    if (a.reported === "noreply") p.steps.push(B("Ask for the status of your earlier complaint and who is handling it.", "अघिल्लो उजुरीको अवस्था र कसले हेर्दैछ सोध्नुहोस्।"));
    if (a.reported === "progress") p.steps.push(B("Ask for an expected timeline and a contact person.", "अनुमानित समयसीमा र सम्पर्क व्यक्ति सोध्नुहोस्।"));

    p.docs.push(B("Short written description of the problem", "समस्याको छोटो लिखित विवरण"));
    p.docs.push(B("Notes on location and dates (photos if safe)", "स्थान र मितिका टिपोट (सुरक्षित भए फोटो)"));
    if (a.scope !== "self") p.docs.push(B("Names of neighbours supporting the request, if they agree", "अनुरोधलाई साथ दिने छिमेकीको नाम, उनीहरू सहमत भए"));
    p.docs.push(B("Formal application (ask whether one is required)", "औपचारिक निवेदन (आवश्यक छ कि सोध्नुहोस्)"));

    p.office = B("Your ward office, then the relevant municipality or rural municipality section", "आफ्नो वडा कार्यालय, त्यसपछि सम्बन्धित नगरपालिका वा गाउँपालिकाको शाखा");
    p.warnings.push(B("Do not put yourself at risk to take photos of dangerous places.", "खतरनाक ठाउँको फोटो लिन आफूलाई जोखिममा नपार्नुहोस्।"));
    p.warnings.push(B("Ask for an official receipt for any official fee. Do not pay informal fees.", "कुनै आधिकारिक शुल्कको आधिकारिक रसिद माग्नुहोस्। अनौपचारिक शुल्क नतिर्नुहोस्।"));
    p.followups.push(B("Follow up politely after about a week and note the response.", "करिब एक हप्तापछि विनम्र रूपमा सोधपुछ गरी जवाफ टिपोट गर्नुहोस्।"));
    p.followups.push(B("If there is no response, ask which higher office you can approach.", "जवाफ नआए कुन माथिल्लो कार्यालयमा जान सकिन्छ सोध्नुहोस्।"));
    return p;
  },

  employment(a) {
    const p = P();
    p.summary = B("You are looking for work, training or business guidance.", "तपाईं रोजगारी, तालिम वा व्यवसायसम्बन्धी मार्गदर्शन खोज्दै हुनुहुन्छ।");
    if (a.goal === "job") {
      p.steps.push(B("Write a simple list of your skills, education and the work you want.", "आफ्ना सीप, शिक्षा र चाहेको काम सरल सूचीमा लेख्नुहोस्।"));
      p.steps.push(B("Ask your local government or employment service about openings.", "रिक्त पदबारे स्थानीय सरकार वा रोजगार सेवासँग सोध्नुहोस्।"));
      if (a.exp === "none") p.steps.push(B("Ask about entry-level work, apprenticeships or short training that builds experience.", "सुरुआती काम, प्रशिक्षार्थी अवसर वा अनुभव बढाउने छोटो तालिमबारे सोध्नुहोस्।"));
      p.steps.push(B("Verify any employer or agent before sharing money or personal details.", "पैसा वा निजी विवरण दिनुअघि रोजगारदाता वा एजेन्टलाई प्रमाणित गर्नुहोस्।"));
    }
    if (a.goal === "training") {
      p.steps.push(B("Ask local government or verified training centres which skills training is available.", "कुन सीप तालिम उपलब्ध छ स्थानीय सरकार वा प्रमाणित तालिम केन्द्रसँग सोध्नुहोस्।"));
      if (a.field === "no") p.steps.push(B("Ask a training centre which skills are in demand locally.", "स्थानीय रूपमा कुन सीपको माग छ तालिम केन्द्रसँग सोध्नुहोस्।"));
      p.steps.push(B("Ask about eligibility, duration, cost and whether a certificate is given.", "योग्यता, अवधि, खर्च र प्रमाणपत्र दिइन्छ कि सोध्नुहोस्।"));
    }
    if (a.goal === "self" || a.goal === "business") {
      p.steps.push(B("Describe your idea in a few sentences: what you offer, to whom, and what you need.", "के दिने, कसलाई र के चाहिन्छ भन्ने आफ्नो विचार केही वाक्यमा लेख्नुहोस्।"));
      p.steps.push(B("Ask your local government's industry or cooperative section about support and registration rules.", "सहयोग र दर्ता नियमबारे स्थानीय सरकारको उद्योग वा सहकारी शाखामा सोध्नुहोस्।"));
      p.steps.push(a.stage === "started"
        ? B("Ask what registration or renewal your existing activity needs.", "तपाईंको हालको कामलाई कस्तो दर्ता वा नवीकरण चाहिन्छ सोध्नुहोस्।")
        : B("Ask what registration or permits are needed before you start.", "सुरु गर्नुअघि कस्तो दर्ता वा अनुमति चाहिन्छ सोध्नुहोस्।"));
    }

    if (a.goal === "job") { p.docs.push(B("Simple CV or skills list (ask if a format is required)", "सरल CV वा सीपको सूची (ढाँचा तोकिएको छ कि सोध्नुहोस्)")); }
    if (a.goal === "job" || a.goal === "training") p.docs.push(B("Education or training certificates (ask which)", "शिक्षा वा तालिमका प्रमाणपत्र (कुन सोध्नुहोस्)"));
    if (a.goal === "training") p.docs.push(B("Identity proof accepted by the training centre (ask which)", "तालिम केन्द्रले मान्ने परिचय प्रमाण (कुन सोध्नुहोस्)"));
    if (a.goal === "self" || a.goal === "business") {
      p.docs.push(B("Short written description of the business idea", "व्यवसाय विचारको छोटो लिखित विवरण"));
      if (a.stage === "started") p.docs.push(B("Existing registration papers, if any (ask which)", "भएमा हालका दर्ता कागजात (कुन सोध्नुहोस्)"));
    }
    p.docs.push(B("Written details of any job offer or training (cost, duration, terms)", "कुनै रोजगारी वा तालिम प्रस्तावको लिखित विवरण (खर्च, अवधि, सर्त)"));

    p.office = a.goal === "training"
      ? B("Verified training centre or local government", "प्रमाणित तालिम केन्द्र वा स्थानीय सरकार")
      : (a.goal === "job"
        ? B("Local government or employment service", "स्थानीय सरकार वा रोजगार सेवा")
        : B("Local government industry or cooperative section", "स्थानीय सरकारको उद्योग वा सहकारी शाखा"));
    p.warnings.push(B("Be careful of offers that ask for money upfront, especially for work abroad.", "अग्रिम पैसा माग्ने प्रस्तावसँग सतर्क रहनुहोस्, विशेषगरी विदेश जाने कामका लागि।"));
    p.warnings.push(B("Never share passwords or bank details with employers or agents.", "रोजगारदाता वा एजेन्टसँग पासवर्ड वा बैंक विवरण कहिल्यै साझा नगर्नुहोस्।"));
    p.followups.push(B("Write down the names and dates of every office or centre you contact.", "सम्पर्क गरेका हरेक कार्यालय वा केन्द्रको नाम र मिति लेख्नुहोस्।"));
    p.followups.push(B("Keep copies of what you submit.", "बुझाएका कागजातको प्रतिलिपि राख्नुहोस्।"));
    return p;
  },

  social(a) {
    const p = P();
    p.summary = B("You want to learn about social support. Eligibility is decided by the official office, not by this site.", "तपाईं सामाजिक सहयोगबारे जान्न चाहनुहुन्छ। योग्यता यो साइटले होइन, आधिकारिक कार्यालयले तोक्छ।");
    p.steps.push(B("Ask your ward office which social support programmes exist for your situation.", "तपाईंको अवस्थाका लागि कुन सामाजिक सहयोग कार्यक्रम छन् वडा कार्यालयमा सोध्नुहोस्।"));
    if (a.need === "senior") p.steps.push(B("Ask about support for senior citizens and what age or conditions apply.", "ज्येष्ठ नागरिक सहयोग र कुन उमेर वा सर्त लागू हुन्छ सोध्नुहोस्।"));
    if (a.need === "disability") p.steps.push(B("Ask about disability support and whether any assessment or identification is needed.", "अपाङ्गता सहयोग र कुनै मूल्याङ्कन वा परिचयपत्र चाहिन्छ कि सोध्नुहोस्।"));
    if (a.need === "single") p.steps.push(B("Ask about support for single women or widows and what proof is needed.", "एकल महिला वा विधवा सहयोग र कस्तो प्रमाण चाहिन्छ सोध्नुहोस्।"));
    if (a.need === "unsure") p.steps.push(B("Describe your situation and ask which programmes might apply.", "आफ्नो अवस्था बताउनुहोस् र कुन कार्यक्रम लागू हुन सक्छ सोध्नुहोस्।"));
    if (a.registered !== "yes") p.steps.push(B("Ask whether you need to register with the ward, and how.", "वडामा दर्ता गर्नुपर्छ कि र कसरी सोध्नुहोस्।"));
    if (a.for === "family") p.steps.push(B("If applying for a family member, ask whether that person must be present.", "परिवारको सदस्यका लागि आवेदन दिँदा उहाँ उपस्थित हुनुपर्छ कि सोध्नुहोस्।"));
    p.steps.push(B("Ask when applications open and how decisions are announced.", "आवेदन कहिले खुल्छ र निर्णय कसरी घोषणा हुन्छ सोध्नुहोस्।"));

    p.docs.push(B("Identity proof accepted by the ward office (ask which)", "वडा कार्यालयले मान्ने परिचय प्रमाण (कुन सोध्नुहोस्)"));
    if (a.need === "senior") p.docs.push(B("Proof of age accepted by the office (ask which)", "कार्यालयले मान्ने उमेरको प्रमाण (कुन सोध्नुहोस्)"));
    if (a.need === "disability") p.docs.push(B("Any disability identification or assessment (ask if required)", "अपाङ्गता परिचयपत्र वा मूल्याङ्कन (आवश्यक छ कि सोध्नुहोस्)"));
    if (a.need === "single") p.docs.push(B("Any document about your family situation (ask which is accepted)", "तपाईंको पारिवारिक अवस्थाबारे कागजात (कुन मान्य हुन्छ सोध्नुहोस्)"));
    p.docs.push(B("Application form (ask where to get it)", "आवेदन फाराम (कहाँ पाइन्छ सोध्नुहोस्)"));

    p.office = B("Your ward office or municipality social section", "आफ्नो वडा कार्यालय वा नगरपालिकाको सामाजिक शाखा");
    p.warnings.push(B("Never pay anyone to guarantee an allowance.", "भत्ता पक्का गरिदिन्छु भन्नेलाई पैसा नतिर्नुहोस्।"));
    p.warnings.push(B("Do not share bank or ID numbers with anyone who is not an official at the office.", "कार्यालयको अधिकृत नभएका व्यक्तिसँग बैंक वा परिचय नम्बर साझा नगर्नुहोस्।"));
    p.followups.push(B("Ask who to contact if your details change.", "तपाईंको विवरण फेरिए कसलाई सम्पर्क गर्ने सोध्नुहोस्।"));
    p.followups.push(B("Note the date you applied and the name of the person you spoke to.", "आवेदन दिएको मिति र कुरा गरेको व्यक्तिको नाम टिपोट गर्नुहोस्।"));
    return p;
  },

  public(a) {
    const p = P();
    p.summary = B("You need a public service. The first task is finding the correct office.", "तपाईंलाई सार्वजनिक सेवा चाहिएको छ। पहिलो काम सही कार्यालय पत्ता लगाउनु हो।");
    p.steps.push(B("Write down exactly what you need, for example the name of the certificate or letter.", "तपाईंलाई ठ्याक्कै के चाहिन्छ, जस्तै प्रमाणपत्र वा पत्रको नाम, लेख्नुहोस्।"));
    p.steps.push(a.know === "yes"
      ? B("Contact that office and ask for the requirements, fees and processing time.", "त्यो कार्यालयमा सम्पर्क गरी आवश्यकता, शुल्क र लाग्ने समय सोध्नुहोस्।")
      : B("Start with your ward office and ask which office handles your request.", "वडा कार्यालयबाट सुरु गर्नुहोस् र तपाईंको अनुरोध कुन कार्यालयले हेर्छ सोध्नुहोस्।"));
    if (a.type === "cert") p.steps.push(B("Ask who can issue it and whether it must be requested in person.", "को जारी गर्छ र व्यक्तिगत रूपमा नै अनुरोध गर्नुपर्छ कि सोध्नुहोस्।"));
    if (a.type === "permit") p.steps.push(B("Ask about conditions, any inspection and renewal rules.", "सर्त, निरीक्षण भए सोको जानकारी र नवीकरण नियम सोध्नुहोस्।"));
    if (a.who === "family") p.steps.push(B("Ask whether you can apply on behalf of a family member and what authority paper is needed.", "परिवारको सदस्यको तर्फबाट आवेदन दिन मिल्छ कि र कस्तो अख्तियारी कागजात चाहिन्छ सोध्नुहोस्।"));
    p.steps.push(B("Ask how to track the status of your request.", "अनुरोधको अवस्था कसरी हेर्ने सोध्नुहोस्।"));

    p.docs.push(B("Identity proof accepted by the office (ask which)", "कार्यालयले मान्ने परिचय प्रमाण (कुन सोध्नुहोस्)"));
    p.docs.push(B("Application form or written request (ask about the format)", "आवेदन फाराम वा लिखित अनुरोध (ढाँचाबारे सोध्नुहोस्)"));
    if (a.type === "cert") p.docs.push(B("Supporting documents related to the certificate (ask which)", "प्रमाणपत्रसँग सम्बन्धित सहायक कागजात (कुन सोध्नुहोस्)"));
    if (a.type === "permit") p.docs.push(B("Documents about the activity or place the permit is for (ask which)", "अनुमति जुन गतिविधि वा स्थानका लागि हो त्यससम्बन्धी कागजात (कुन सोध्नुहोस्)"));
    if (a.who === "family") p.docs.push(B("Authority letter or other proof for acting on someone's behalf (ask which)", "अर्काको तर्फबाट काम गर्ने अख्तियारी पत्र वा प्रमाण (कुन सोध्नुहोस्)"));

    p.office = B("Your ward office first. They can point you to the correct office.", "पहिले आफ्नो वडा कार्यालय। उनीहरूले सही कार्यालय देखाउन सक्छन्।");
    p.warnings.push(B("Keep official receipts for any fee you pay.", "तिरेको कुनै पनि शुल्कको आधिकारिक रसिद राख्नुहोस्।"));
    p.warnings.push(B("Be cautious of middlemen who ask for extra payments.", "थप पैसा माग्ने बिचौलियाबाट सतर्क रहनुहोस्।"));
    p.followups.push(B("Note the processing time you are told and the date to check back.", "बताइएको प्रक्रिया समय र फेरि सोध्ने मिति टिपोट गर्नुहोस्।"));
    p.followups.push(B("If you are sent to another office, ask for the name of the section.", "अर्को कार्यालय पठाइएमा शाखाको नाम सोध्नुहोस्।"));
    return p;
  },

  other(a) {
    const p = P();
    p.summary = B("Your situation does not fit one area, so this plan is general. Start by clarifying what you need.", "तपाईंको अवस्था एउटै क्षेत्रमा नमिल्ने भएकाले यो योजना सामान्य छ। पहिले आफूलाई के चाहिन्छ स्पष्ट पार्नुहोस्।");
    p.steps.push(B("Write your problem in two or three clear sentences.", "आफ्नो समस्या दुई-तीन स्पष्ट वाक्यमा लेख्नुहोस्।"));
    p.steps.push(a.know === "yes"
      ? B("Contact that office and ask what is needed.", "त्यो कार्यालयमा सम्पर्क गरी के चाहिन्छ सोध्नुहोस्।")
      : B("Ask your ward office. They can usually point you to the correct office.", "आफ्नो वडा कार्यालयमा सोध्नुहोस्। उनीहरूले सामान्यतया सही कार्यालय देखाउन सक्छन्।"));
    if (a.type === "complaint") p.steps.push(B("Write down what happened, when and who was involved, and ask how to submit a formal complaint.", "के भयो, कहिले र को संलग्न थिए लेख्नुहोस् र औपचारिक उजुरी कसरी दिने सोध्नुहोस्।"));
    if (a.type === "info") p.steps.push(B("Ask the relevant office whether the information is public and how to request it.", "जानकारी सार्वजनिक हो कि र कसरी माग्ने सम्बन्धित कार्यालयमा सोध्नुहोस्।"));
    if (a.type === "unsure") p.steps.push(B("Try describing the problem with different words on the home page, or pick a closer area.", "गृहपृष्ठमा फरक शब्दमा समस्या लेखेर हेर्नुहोस्, वा नजिकको क्षेत्र छान्नुहोस्।"));

    p.docs.push(B("Short written summary of the problem", "समस्याको छोटो लिखित सारांश"));
    p.docs.push(B("Identity proof accepted by the office (ask which)", "कार्यालयले मान्ने परिचय प्रमाण (कुन सोध्नुहोस्)"));
    if (a.type === "complaint") p.docs.push(B("Notes on dates and what happened, plus copies of letters or receipts", "मिति र के भयो भन्ने टिपोट, साथै पत्र वा रसिदका प्रतिलिपि"));

    p.office = B("Your ward office, then the relevant office they point you to", "आफ्नो वडा कार्यालय, त्यसपछि उनीहरूले देखाएको सम्बन्धित कार्यालय");
    p.warnings.push(B("Do not share passwords, bank details or citizenship numbers by phone or message.", "फोन वा सन्देशमा पासवर्ड, बैंक विवरण वा नागरिकता नम्बर साझा नगर्नुहोस्।"));
    p.followups.push(B("Write down who you spoke to and what they told you.", "कोसँग कुरा गर्नुभयो र उनीहरूले के भने लेख्नुहोस्।"));
    p.followups.push(B("If the answer is unclear, ask for it in writing.", "जवाफ अस्पष्ट भए लिखित रूपमा माग्नुहोस्।"));
    return p;
  }
};

/** Full plan object. `source` is the field to fill after real verification (status "verified", name, https url). */
function buildPlan(cat, answers) {
  const builder = PLANS[cat];
  if (!builder) return null;
  const plan = builder(answers);
  plan.cat = cat;
  plan.general = true;
  plan.source = { status: "pending", name: null, url: null };
  plan.answerList = visibleQuestions(cat, answers)
    .filter((q) => answers[q.id])
    .map((q) => ({ q: q.short, a: findOption(cat, q.id, answers[q.id]) }));
  return plan;
}

/** Key for saving checklist ticks. Contains only option IDs, never personal data. */
function checklistKey(cat, answers) {
  return cat + ":" + Object.keys(answers).sort().map((k) => k + "=" + answers[k]).join("|");
}

/* ===== END OF PART 3 — paste PART 4 directly below this line ===== */
/* ==========================================================
   PART 4/4: screens, checklist, export, events, start-up
   ========================================================== */

/* ---------- Small helpers ---------- */
function setInputError(key) {
  state.inputErrKey = key || null;
  const el = $("inputError");
  const input = $("problemInput");
  if (!el || !input) return;
  if (key) {
    el.textContent = t(key);
    el.hidden = false;
    input.setAttribute("aria-invalid", "true");
  } else {
    el.textContent = "";
    el.hidden = true;
    input.removeAttribute("aria-invalid");
  }
}

function setFeedbackError(key) {
  state.fbErrKey = key || null;
  const el = $("fbError");
  if (!el) return;
  el.textContent = key ? t(key) : "";
  el.hidden = !key;
}

function safeHttpsUrl(u) {
  try {
    const url = new URL(String(u));
    return url.protocol === "https:" ? url.href : null;
  } catch (e) { return null; }
}

function catIcon(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.icon : "";
}

/* ---------- Session (option IDs only) ---------- */
function persistSession() {
  if (!state.cat || state.view === "none" || state.view === "choose") {
    Store.data.session = null;
  } else {
    Store.data.session = {
      cat: state.cat,
      answers: state.answers,
      qIndex: state.qIndex,
      view: state.view === "plan" ? "plan" : "question"
    };
  }
  Store.save();
}

function addHistory(cat) {
  Store.data.history = [cat].concat(Store.data.history.filter((x) => x !== cat)).slice(0, 5);
  Store.save();
  renderHistory();
}

function renderHistory() {
  const row = $("historyRow");
  if (!row) return;
  const list = Store.data.history.filter(isCategory);
  if (!list.length) { row.hidden = true; row.innerHTML = ""; return; }
  row.hidden = false;
  row.innerHTML =
    `<span>${esc(t("history_label"))}</span>` +
    list.map((id) => `<button type="button" class="chip" data-cat="${esc(id)}">${catIcon(id)} ${esc(catName(id))}</button>`).join("") +
    `<button type="button" class="chip" data-action="clearHistory">${esc(t("history_clear"))}</button>`;
}

function renderLiveSuggest() {
  const box = $("liveSuggest");
  const input = $("problemInput");
  if (!box || !input) return;
  const value = input.value.trim();
  const ids = value.length >= 3 ? Detector.live(value) : [];
  if (!ids.length) { box.innerHTML = ""; return; }
  box.innerHTML =
    `<span class="suggest-label">${esc(t("suggest_label"))}</span>` +
    ids.map((id) => `<button type="button" class="chip" data-cat="${esc(id)}">${catIcon(id)} ${esc(catName(id))}</button>`).join("");
}

/* ---------- Workflow control ---------- */
function startWorkflow(cat, opts) {
  if (!isCategory(cat) || !WORKFLOWS[cat]) return;
  state.cat = cat;
  state.answers = {};
  state.qIndex = 0;
  state.detected = Boolean(opts && opts.detected);
  state.view = "question";
  addHistory(cat);
  persistSession();
  render(true);
  scrollToEl($("workflowSection"));
}

function showChoose(reason) {
  state.view = "choose";
  state.chooseReason = reason || "manual";
  state.cat = null;
  persistSession();
  render(true);
  scrollToEl($("workflowSection"));
}

function closeWorkflow() {
  state.view = "none";
  state.cat = null;
  state.answers = {};
  state.qIndex = 0;
  state.detected = false;
  persistSession();
  render(false);
}

async function restartWorkflow() {
  const hasProgress = Object.keys(state.answers).length > 0 || state.view === "plan";
  if (hasProgress) {
    const ok = await UI.confirm("dlg_title", "dlg_text", "dlg_ok");
    if (!ok) return;
  }
  if (state.cat) delete Store.data.checks[checklistKey(state.cat, state.answers)];
  state.answers = {};
  state.qIndex = 0;
  state.detected = false;
  state.view = "question";
  persistSession();
  render(true);
}

function showPlanWithLoading() {
  state.view = "loading";
  render(true);
  const delay = prefersReducedMotion() ? 0 : 650;
  setTimeout(() => {
    if (state.view === "loading") {
      state.view = "plan";
      persistSession();
      render(true);
    }
  }, delay);
}

/* ---------- Rendering ---------- */
function render(animate) {
  const root = $("workflowRoot");
  const section = $("workflowSection");
  if (!root || !section) return;

  section.hidden = state.view === "none";
  if (state.view === "none") { root.innerHTML = ""; return; }

  if (animate) {
    root.classList.remove("is-switching");
    void root.offsetWidth; // restart the CSS animation
    root.classList.add("is-switching");
  }

  if (state.view === "choose") renderChoose();
  else if (state.view === "loading") renderLoading();
  else if (state.view === "plan") renderPlan();
  else renderQuestion();
}

function renderLoading() {
  $("workflowRoot").innerHTML =
    `<div class="loading-box"><span class="spinner" aria-hidden="true"></span><p>${esc(t("loading"))}</p></div>`;
}

function renderChoose() {
  const reason = state.chooseReason || "manual";
  const first = (state.candidates || []).filter(isCategory);
  const order = first.concat(CATEGORIES.map((c) => c.id).filter((id) => first.indexOf(id) === -1));
  const helpKey = reason === "multi" ? "unsure_multi" : "unsure_none";
  const examples = [t("ex_birth"), t("ex_scholar"), t("ex_farm"), t("ex_road")].join(" · ");

  $("workflowRoot").innerHTML =
    `<div class="wf-top"><span class="eyebrow">${esc(t("cat_title"))}</span></div>` +
    `<h2 class="wf-title">${esc(t("unsure_title"))}</h2>` +
    (reason === "manual" ? "" : `<p class="wf-help">${esc(t(helpKey))}</p>`) +
    `<div class="wf-options">` +
    order.map((id) => `<button type="button" class="opt-btn" data-cat="${esc(id)}"><span>${catIcon(id)} ${esc(catName(id))}</span></button>`).join("") +
    `</div>` +
    `<p class="wf-help" style="margin-top:14px">${esc(t("examples_label"))} ${esc(examples)}</p>` +
    `<div class="wf-nav"><button type="button" class="btn btn-ghost" data-action="close">${esc(t("btn_close"))}</button></div>`;
}

function renderQuestion() {
  const root = $("workflowRoot");
  const wf = WORKFLOWS[state.cat];
  if (!wf) { closeWorkflow(); return; }
  const qs = visibleQuestions(state.cat, state.answers);
  if (!qs.length) { closeWorkflow(); return; }
  if (state.qIndex > qs.length - 1) state.qIndex = qs.length - 1;
  if (state.qIndex < 0) state.qIndex = 0;

  const q = qs[state.qIndex];
  const pct = Math.round(((state.qIndex + 1) / qs.length) * 100);
  const isLast = state.qIndex === qs.length - 1;
  const chosen = state.answers[q.id];

  let h = `<div class="wf-top"><span class="eyebrow">${esc(catName(state.cat))}</span>` +
    `<span class="tag tag-pending">${esc(t("general_tag"))}</span></div>`;
  h += `<h2 class="wf-title">${esc(L(wf.title))}</h2>`;

  if (state.detected && state.qIndex === 0) {
    h += `<div class="summary-box"><strong>${esc(t("detected", { cat: catName(state.cat) }))}</strong>` +
      `<p class="wf-help">${esc(t("kw_note"))}</p>` +
      `<button type="button" class="btn btn-ghost btn-sm" style="margin-top:10px" data-action="choose">${esc(t("not_right"))}</button></div>`;
  }

  h += `<div class="progress-wrap"><div class="progress-label"><span>${esc(t("q_of", { n: state.qIndex + 1, total: qs.length }))}</span><span>${pct}%</span></div>` +
    `<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">` +
    `<div class="progress-fill" id="qFill" data-w="${pct}"></div></div></div>`;

  h += `<h3 class="wf-question">${esc(L(q.q))}</h3>`;
  h += `<div class="wf-options" role="group" aria-label="${esc(L(q.q))}">` +
    q.options.map((o) =>
      `<button type="button" class="opt-btn${chosen === o.id ? " is-selected" : ""}" data-opt="${esc(o.id)}" aria-pressed="${chosen === o.id}">` +
      `<span>${esc(L(o))}</span></button>`).join("") +
    `</div>`;
  h += `<p class="field-error" id="qError" role="alert" hidden></p>`;

  h += `<div class="wf-nav">` +
    (state.qIndex > 0 ? `<button type="button" class="btn btn-ghost" data-action="back">${esc(t("btn_back"))}</button>` : "") +
    `<button type="button" class="btn btn-primary" data-action="next">${esc(isLast ? t("btn_see_plan") : t("btn_continue"))}</button>` +
    `<button type="button" class="btn btn-ghost" data-action="restart">${esc(t("btn_restart"))}</button>` +
    `</div>`;

  root.innerHTML = h;
  requestAnimationFrame(() => {
    const fill = $("qFill");
    if (fill) fill.style.width = fill.getAttribute("data-w") + "%";
  });
}

function renderPlan() {
  const plan = buildPlan(state.cat, state.answers);
  if (!plan) { closeWorkflow(); return; }
  const wf = WORKFLOWS[state.cat];
  const key = checklistKey(state.cat, state.answers);
  const ticked = Store.data.checks[key] || [];

  const listHtml = (arr) => `<ul class="plan-list">${arr.map((x) => `<li>${esc(L(x))}</li>`).join("")}</ul>`;

  let h = `<div class="wf-top"><span class="eyebrow">${esc(t("plan_eyebrow"))}</span>` +
    `<span class="tag tag-pending">${esc(t("general_tag"))}</span></div>`;
  h += `<h2 class="wf-title">${esc(L(wf.title))}</h2>`;

  if (state.cat === "health") h += `<div class="danger-box"><strong>${esc(t("emergency"))}</strong></div>`;

  h += `<section class="plan-section"><h3>${esc(t("plan_summary"))}</h3><p>${esc(L(plan.summary))}</p></section>`;

  if (plan.answerList.length) {
    h += `<div class="summary-box"><strong>${esc(t("plan_answers"))}</strong><dl>` +
      plan.answerList.map((x) => `<dt>${esc(L(x.q))}</dt><dd>${esc(L(x.a))}</dd>`).join("") +
      `</dl></div>`;
  }

  h += `<section class="plan-section"><h3>${esc(t("plan_steps"))}</h3><ol class="plan-steps">` +
    plan.steps.map((s) => `<li>${esc(L(s))}</li>`).join("") + `</ol></section>`;

  h += `<section class="plan-section"><h3>${esc(t("plan_office"))}</h3><p>${esc(L(plan.office))}</p></section>`;

  h += `<section class="plan-section"><h3>${esc(t("plan_docs"))}</h3>` +
    `<p class="wf-help">${esc(t("local_note"))}</p>` +
    `<div class="progress-wrap"><div class="progress-label"><span id="cntDone"></span><span id="cntLeft"></span></div>` +
    `<div class="progress-track" id="chkBar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="${esc(t("plan_progress"))}">` +
    `<div class="progress-fill" id="chkFill"></div></div></div>` +
    `<div class="checklist">` +
    plan.docs.map((d, i) =>
      `<label class="check-item"><input type="checkbox" data-idx="${i}"${ticked.indexOf(i) !== -1 ? " checked" : ""}><span>${esc(L(d))}</span></label>`
    ).join("") +
    `</div><div id="doneMsg" aria-live="polite"></div></section>`;

  if (plan.warnings.length) {
    h += `<div class="warn-box"><strong>${esc(t("plan_warnings"))}</strong>${listHtml(plan.warnings)}</div>`;
  }

  h += `<section class="plan-section"><h3>${esc(t("plan_followup"))}</h3>${listHtml(plan.followups)}</section>`;

  const verified = plan.source.status === "verified";
  const link = verified ? safeHttpsUrl(plan.source.url) : null;
  h += `<div class="source-box"><strong>${esc(t("source_title"))}</strong> ` +
    `<span class="tag ${verified ? "tag-verified" : "tag-pending"}">${esc(t(verified ? "source_verified" : "source_pending"))}</span>` +
    `<p class="wf-help">${verified && plan.source.name ? esc(plan.source.name) : esc(t("source_pending_text"))}</p>` +
    (link ? `<p><a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(link)}</a></p>` : "") +
    `</div>`;

  h += `<p class="disclaimer">${esc(t("verify_note"))}</p>`;

  h += `<div class="plan-actions">` +
    `<button type="button" class="btn btn-ghost" data-action="editAnswers">${esc(t("btn_back"))}</button>` +
    `<button type="button" class="btn btn-primary" data-action="print">${esc(t("btn_print"))}</button>` +
    `<button type="button" class="btn btn-primary" data-action="download">${esc(t("btn_download"))}</button>` +
    `<button type="button" class="btn btn-ghost" data-action="resetChecklist">${esc(t("btn_reset_check"))}</button>` +
    `<button type="button" class="btn btn-ghost" data-action="restart">${esc(t("btn_restart"))}</button>` +
    `</div>`;

  $("workflowRoot").innerHTML = h;
  requestAnimationFrame(updateChecklistUI);
}

/* ---------- Checklist ---------- */
function updateChecklistUI() {
  const boxes = document.querySelectorAll("#workflowRoot input[data-idx]");
  if (!boxes.length) return;
  let done = 0;
  boxes.forEach((b) => {
    if (b.checked) done++;
    const row = b.closest(".check-item");
    if (row) row.classList.toggle("is-done", b.checked);
  });
  const total = boxes.length;
  const pct = Math.round((done / total) * 100);
  const fill = $("chkFill"), bar = $("chkBar");
  if (fill) fill.style.width = pct + "%";
  if (bar) bar.setAttribute("aria-valuenow", String(pct));
  if ($("cntDone")) $("cntDone").textContent = t("count_done", { n: done });
  if ($("cntLeft")) $("cntLeft").textContent = t("count_left", { n: total - done });
  if ($("doneMsg")) {
    $("doneMsg").innerHTML = done === total ? `<p class="done-msg">${esc(t("done_all"))}</p>` : "";
  }
}

function onCheck(box) {
  const idx = parseInt(box.getAttribute("data-idx"), 10);
  if (!Number.isInteger(idx)) return;
  const key = checklistKey(state.cat, state.answers);
  const set = new Set(Store.data.checks[key] || []);
  if (box.checked) set.add(idx); else set.delete(idx);
  Store.data.checks[key] = Array.from(set).sort((a, b) => a - b);
  Store.save();
  updateChecklistUI();
}

async function resetChecklist() {
  const ok = await UI.confirm("reset_title", "reset_text", "reset_ok");
  if (!ok) return;
  delete Store.data.checks[checklistKey(state.cat, state.answers)];
  Store.save();
  document.querySelectorAll("#workflowRoot input[data-idx]").forEach((b) => { b.checked = false; });
  updateChecklistUI();
  UI.toast(t("toast_reset"), "success");
}

/* ---------- Print and download ---------- */
function planToText() {
  const plan = buildPlan(state.cat, state.answers);
  if (!plan) return "";
  const wf = WORKFLOWS[state.cat];
  const ticked = Store.data.checks[checklistKey(state.cat, state.answers)] || [];
  const out = [];
  out.push(t("exp_title"));
  out.push(L(wf.title));
  out.push(t("exp_date") + ": " + new Date().toLocaleDateString());
  out.push("");
  if (state.cat === "health") { out.push(t("emergency")); out.push(""); }
  out.push(t("plan_summary").toUpperCase());
  out.push(L(plan.summary));
  out.push("");
  if (plan.answerList.length) {
    out.push(t("plan_answers").toUpperCase());
    plan.answerList.forEach((x) => out.push("- " + L(x.q) + ": " + L(x.a)));
    out.push("");
  }
  out.push(t("plan_steps").toUpperCase());
  plan.steps.forEach((s, i) => out.push((i + 1) + ". " + L(s)));
  out.push("");
  out.push(t("plan_office").toUpperCase());
  out.push(L(plan.office));
  out.push("");
  out.push(t("plan_docs").toUpperCase());
  plan.docs.forEach((d, i) => out.push((ticked.indexOf(i) !== -1 ? "[x] " : "[ ] ") + L(d)));
  out.push("");
  out.push(t("plan_warnings").toUpperCase());
  plan.warnings.forEach((w) => out.push("! " + L(w)));
  out.push("");
  out.push(t("plan_followup").toUpperCase());
  plan.followups.forEach((f) => out.push("- " + L(f)));
  out.push("");
  out.push(t("source_title") + ": " + t("source_pending"));
  out.push("");
  out.push(t("verify_note"));
  return out.join("\n");
}

function downloadPlan() {
  try {
    const text = planToText();
    if (!text) { UI.toast(t("toast_error"), "error"); return; }
    const blob = new Blob(["\uFEFF" + text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sajilo-nepal-plan.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    UI.toast(t("toast_downloaded"), "success");
  } catch (e) {
    console.error(e);
    UI.toast(t("toast_error"), "error");
  }
}

function printPlan() {
  UI.toast(t("toast_printing"), "info");
  setTimeout(() => { try { window.print(); } catch (e) { UI.toast(t("toast_error"), "error"); } }, 200);
}

/* ---------- Workflow event handlers ---------- */
function onOption(optId) {
  if (state.view !== "question") return;
  const qs = visibleQuestions(state.cat, state.answers);
  const q = qs[state.qIndex];
  if (!q || !findOption(state.cat, q.id, optId)) return;
  state.answers[q.id] = optId;
  pruneAnswers(state.cat, state.answers);
  persistSession();
  renderQuestion();
  const btn = document.querySelector('#workflowRoot [data-opt="' + optId + '"]');
  if (btn) btn.focus({ preventScroll: true });
}

function onNext() {
  const qs = visibleQuestions(state.cat, state.answers);
  const q = qs[state.qIndex];
  if (!q) return;
  if (!state.answers[q.id]) {
    const err = $("qError");
    if (err) { err.textContent = t("choose_one"); err.hidden = false; }
    const first = document.querySelector("#workflowRoot [data-opt]");
    if (first) first.focus({ preventScroll: true });
    return;
  }
  if (state.qIndex < qs.length - 1) {
    state.qIndex++;
    persistSession();
    render(true);
  } else {
    showPlanWithLoading();
  }
}

function onBack() {
  if (state.qIndex > 0) {
    state.qIndex--;
    persistSession();
    render(true);
  }
}

function onEditAnswers() {
  const qs = visibleQuestions(state.cat, state.answers);
  state.view = "question";
  state.qIndex = Math.max(0, qs.length - 1);
  persistSession();
  render(true);
}

function onWorkflowClick(e) {
  const root = $("workflowRoot");
  const el = e.target.closest("[data-action],[data-opt],[data-cat]");
  if (!el || !root.contains(el)) return;

  if (el.hasAttribute("data-opt")) { onOption(el.getAttribute("data-opt")); return; }
  if (el.hasAttribute("data-cat")) { startWorkflow(el.getAttribute("data-cat"), { detected: false }); return; }

  switch (el.getAttribute("data-action")) {
    case "next": onNext(); break;
    case "back": onBack(); break;
    case "restart": restartWorkflow(); break;
    case "choose": showChoose("manual"); break;
    case "close": closeWorkflow(); break;
    case "editAnswers": onEditAnswers(); break;
    case "print": printPlan(); break;
    case "download": downloadPlan(); break;
    case "resetChecklist": resetChecklist(); break;
  }
}

/* ---------- Language change (keeps answers, progress and typed text) ---------- */
function onLanguageChange() {
  if (state.view !== "none") render(false);
  renderHistory();
  renderLiveSuggest();
  if (state.inputErrKey) setInputError(state.inputErrKey);
  if (state.fbErrKey) setFeedbackError(state.fbErrKey);
}

/* ---------- Search form ---------- */
function onSearchSubmit(e) {
  e.preventDefault();
  const input = $("problemInput");
  const btn = $("findBtn");
  const raw = input.value.trim();

  if (!raw) { setInputError("err_empty"); input.focus(); return; }
  if (raw.length < 3) { setInputError("err_short"); input.focus(); return; }
  setInputError(null);

  btn.classList.add("is-loading");
  btn.disabled = true;
  const delay = prefersReducedMotion() ? 0 : 450;

  setTimeout(() => {
    btn.classList.remove("is-loading");
    btn.disabled = false;
    const result = Detector.detect(raw); // the typed text is only analysed, never stored or inserted as HTML
    state.candidates = result.candidates;
    if (result.status === "match") {
      startWorkflow(result.category, { detected: true });
    } else {
      showChoose(result.status === "ambiguous" ? "multi" : "none");
    }
  }, delay);
}

/* ---------- Feedback form (opens a prefilled GitHub issue) ---------- */
function onFeedbackSubmit(e) {
  e.preventDefault();
  const text = $("fbText").value.trim();
  if (!text) { setFeedbackError("fb_empty"); $("fbText").focus(); return; }
  setFeedbackError(null);

  const types = { idea: "Idea", error: "Wrong information", bug: "Website problem" };
  const typeKey = types[$("fbType").value] ? $("fbType").value : "idea";
  const title = "[" + types[typeKey] + "] Feedback from website";
  const body = text + "\n\n— Sent from SAJILO NEPAL v" + SN_VERSION + " (" + state.lang + ")";
  const url = "https://github.com/ninjaa583-ctrl/sajilo-nepal/issues/new?title=" +
    encodeURIComponent(title) + "&body=" + encodeURIComponent(body);

  UI.toast(t("fb_opened"), "info");
  window.open(url, "_blank", "noopener");
}

/* ---------- Restore previous session after refresh ---------- */
function restoreSession() {
  const s = Store.data.session;
  if (!s || !isCategory(s.cat) || !WORKFLOWS[s.cat]) return;
  const answers = sanitizeAnswers(s.cat, s.answers);
  if (!Object.keys(answers).length) return;

  const qs = visibleQuestions(s.cat, answers);
  const allAnswered = qs.every((q) => answers[q.id]);
  state.cat = s.cat;
  state.answers = answers;
  state.detected = false;
  state.qIndex = Math.min(Math.max(parseInt(s.qIndex, 10) || 0, 0), Math.max(qs.length - 1, 0));
  state.view = s.view === "plan" && allAnswered ? "plan" : "question";
  render(false);
  UI.toast(t("toast_restored"), "info");
}

/* ---------- Start-up ---------- */
function bindEvents() {
  $("langToggle").addEventListener("click", () => I18N.toggle());

  $("problemForm").addEventListener("submit", onSearchSubmit);
  $("clearBtn").addEventListener("click", () => {
    $("problemInput").value = "";
    setInputError(null);
    renderLiveSuggest();
    $("problemInput").focus();
  });

  let timer = null;
  $("problemInput").addEventListener("input", () => {
    if (state.inputErrKey) setInputError(null);
    clearTimeout(timer);
    timer = setTimeout(renderLiveSuggest, 200);
  });
  $("problemInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) $("problemForm").requestSubmit();
  });

  $("suggestions").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-example]");
    if (!chip) return;
    const text = t(chip.getAttribute("data-example"));
    if (!text) return;
    $("problemInput").value = text;
    setInputError(null);
    renderLiveSuggest();
    $("problemInput").focus();
  });

  $("liveSuggest").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (chip && isCategory(chip.getAttribute("data-cat"))) {
      startWorkflow(chip.getAttribute("data-cat"), { detected: true });
    }
  });

  $("historyRow").addEventListener("click", (e) => {
    const el = e.target.closest("[data-cat],[data-action]");
    if (!el) return;
    if (el.getAttribute("data-action") === "clearHistory") {
      Store.data.history = [];
      Store.save();
      renderHistory();
      UI.toast(t("history_cleared"), "success");
    } else if (isCategory(el.getAttribute("data-cat"))) {
      startWorkflow(el.getAttribute("data-cat"), { detected: false });
    }
  });

  $("categoryGrid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-category]");
    if (card && isCategory(card.getAttribute("data-category"))) {
      startWorkflow(card.getAttribute("data-category"), { detected: false });
    }
  });

  const root = $("workflowRoot");
  root.addEventListener("click", onWorkflowClick);
  root.addEventListener("change", (e) => {
    if (e.target && e.target.matches && e.target.matches("input[data-idx]")) onCheck(e.target);
  });

  $("feedbackForm").addEventListener("submit", onFeedbackSubmit);
  $("fbText").addEventListener("input", () => { if (state.fbErrKey) setFeedbackError(null); });
}

function init() {
  try {
    Store.load();
    state.lang = Store.data.lang === "ne" ? "ne" : "en";
    I18N.apply();
    initNav();
    initReveal();
    bindEvents();
    renderHistory();
    restoreSession();
  } catch (err) {
    console.error("SAJILO NEPAL start-up error:", err);
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }
}

let errorToastShown = false;
window.addEventListener("error", (e) => {
  console.error(e.error || e.message);
  if (!errorToastShown) { errorToastShown = true; UI.toast(t("toast_error"), "error"); }
});

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();

/* ===== END OF script.js ===== */
