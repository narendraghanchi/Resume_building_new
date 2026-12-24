const form = document.getElementById("resumeForm");
const resume = document.getElementById("resume");
const printBtn = document.getElementById("printBtn");

// Input box ki value nikalne wala function
function getValue(id) {
  return document.getElementById(id).value.trim();
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // page reload hone se rokta hai

  document.getElementById("r-name").textContent = getValue("name");
  document.getElementById("r-contact").textContent =
    getValue("email") + " | " + getValue("phone");

  const sections = ["objective", "education", "skills", "experience", "projects"];

  sections.forEach(function (id) {
    const value = getValue(id);
    const output = document.getElementById("r-" + id);
    output.textContent = value;
    // khali section ko chhupa do
    output.parentElement.classList.toggle("hidden", value === "");
  });

  resume.classList.remove("hidden");
  printBtn.classList.remove("hidden");
  resume.scrollIntoView({ behavior: "smooth" });
});

printBtn.addEventListener("click", function () {
  window.print(); // yahan "Save as PDF" chun sakte hain
});
