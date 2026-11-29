// JavaScript source code
// a1: connect javaScript
console.log("JavaScript is connected!");

// a2: variables
const myname = "Blaine Church";
let currentYear = 2026;
const skills = ["HTML", "JavaScript", "Microsoft Excel"];

console.log(myname);
console.log(currentYear);
console.log(skills);

// a3: functions
function learningMessage(skill) {
    return `I'm learning ${skill}!`;
}

console.log(learningMessage("JavaScript"));
console.log(learningMessage("CSS Grid"));

// a4: finding elements
// chosen elements:
// 1. <h1>
// 2. #project gallery
// 3. .footer.nav
const pageTitle = document.querySelector("#pagetitle");
const projectGallery = document.querySelector("#projectgallery");
const footerNav = document.querySelector(".footer.nav");

console.log(pageTitle);
console.log(projectGallery);
console.log(footerNav);

// A5: Your first event
const header = document.querySelector("#pagetitle");

header.addEventListener("click", function () {
    console.log("Heading clicked!");
});

