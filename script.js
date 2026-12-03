const problemInput = document.getElementById("problemInput");
const findHelp = document.getElementById("findHelp");

findHelp.addEventListener("click", () => {
  const problem = problemInput.value.trim();

  if (!problem) {
    alert("Please describe your problem first.");
    return;
  }

  alert(
    "Your problem has been received:\n\n" +
    problem +
    "\n\nThe SAJILO Action Engine is coming soon."
  );
});

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;

    const names = {
      education: "Education",
      government: "Government services",
      agriculture: "Agriculture",
      healthcare: "Healthcare",
      employment: "Employment",
      daily: "Daily life"
    };

    problemInput.value = "I need help with " + names[category] + ".";
    problemInput.scrollIntoView({ behavior: "smooth" });
    problemInput.focus();
  });
});
