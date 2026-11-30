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

// Time based greeting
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
    }  else {
        return `Up late, ${blaine}? you should really get to bed.`;
    }
}
    const currentHour = new Date().getHours();
    greetingEl.textContent = getTimeGreeting(currentHour);
}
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



//  A list visitors can add to
const goalInput = document.querySelector("#goalinput");
const addGoalBtn = document.querySelector("#addgoalbtn");
const goalList = document.querySelector("#goallist");
const goalFeedback = document.querySelector("#goalfeedback");

function addGoalItem() {
    const text = goalInput.value.trim();

    if (text === "") {
        goalFeedback.textContent = "Please enter a goal before adding it to the list.";
        goalInput.focus();
        return;
    }

    goalFeedback.textContent = "";

    const li = document.createElement("li");
    li.className = "goalitem";

    const span = document.createElement("span");
    span.textContent = text;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "removegoalbtn";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(removeBtn);
    goalList.appendChild(li);

    goalInput.value = "";
    goalInput.focus();
}

addGoalBtn.addEventListener("click", addGoalItem);

goalInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addGoalItem();
    }
});

//  Live character counter
const messageTextarea = document.querySelector("#message");
const charCounter = document.querySelector("#charcounter");
const maxChars = Number(messageTextarea.getAttribute("maxlength")) || 500;
const warningThreshold = 450;

function updateCharCounter() {
    const currentLength = messageTextarea.value.length;
    charCounter.textContent = `${currentLength} / ${maxChars} characters`;

    if (currentLength >= warningThreshold) {
        charCounter.classList.add("nearlimit");
    } else {
        charCounter.classList.remove("nearlimit");
    }
}


messageTextarea.addEventListener("input", updateCharCounter);
updateCharCounter();

// Contact form with a thankyou message
const contactForm = document.querySelector("#contactform");
const nameInput = document.querySelector("#name");
const subjectSelect = document.querySelector("#subject");
const thankYouBox = document.querySelector("#thankyoumessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const visitorname = nameInput.value.trim();
    const chosenreason = subjectSelect.value;

    thankYouBox.innerHTML = `
        <p><strong>Thank you, ${visitorname}!</strong></p>
        <p>Your message regarding <strong>${chosenreason}</strong> has been received.</p>
    `;
    thankYouBox.hidden = false;

    contactForm.reset();
    updateCharCounter();
});
