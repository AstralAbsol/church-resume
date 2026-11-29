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

//  Time based greeting
const greetingEl = document.querySelector("#greeting");

function getTimeGreeting(hour) {
    if (hour >= 0 & hour < 5) {
        return `Don't you think its a bit early, ${myname}?`;
    } else if (hour < 12) {
        return `Good afternoon, ${myname}. ready to get to work`;
    } else if (hour < 17) {
        return `Good evening, ${myname}. hard at work huh?`;
    } else if (hour < 22) {
        return `Good night, ${myname}.dont stay up too late`;
    } 
}


const currentHour = new Date().getHours();
greetingEl.textContent = getTimeGreeting(currentHour);



//  Dark mode button
const darkModeBtn = document.querySelector("#darkmodetoggle");

if (darkModeBtn) {
    darkModeBtn.addEventListener("click", function () {
        const isDark = document.body.classList.toggle("dark");
        darkModeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
        darkModeBtn.setAttribute("aria-pressed", String(isDark));
    });
}


// Clickable cards that reveal details
const projectCards = document.querySelectorAll(".projectcard");

projectCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const isExpanded = card.classList.toggle("expanded");
        const detailsEl = card.querySelector(".carddetails");
        const extraText = card.dataset.details;

        if (isExpanded) {
            detailsEl.textContent = extraText;
            detailsEl.hidden = false;
        } else {
            detailsEl.textContent = "";
            detailsEl.hidden = true;
        }
    });
});
