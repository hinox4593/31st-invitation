/* =========================================================
   31ST INVITATION
   COMPLETE SCRIPT
   Fake microphone recording - NO microphone permission needed
   ========================================================= */

console.log("31st Invitation website loaded successfully.");


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const intro = document.getElementById("intro");
const mainPage = document.getElementById("mainPage");
const addonsPage = document.getElementById("addonsPage");
const voicePage = document.getElementById("voicePage");
const finalPage = document.getElementById("finalPage");

const introText = document.getElementById("introText");
const seriousText = document.getElementById("seriousText");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const addonOptions = document.querySelectorAll(".addon-option");
const dengueBtn = document.getElementById("dengueBtn");
const selectionStatus = document.getElementById("selectionStatus");
const continueBtn = document.getElementById("continueBtn");

const micBtn = document.getElementById("micBtn");
const micStatus = document.getElementById("micStatus");
const speechResult = document.getElementById("speechResult");
const spokenText = document.getElementById("spokenText");
const finalizeBtn = document.getElementById("finalizeBtn");

const duckCommentator = document.getElementById("duckCommentator");
const duckComment = document.getElementById("duckComment");
const commentatorDuck = document.querySelector(".commentator-duck");


/* =========================================================
   HELPER — SHOW / HIDE PAGES
   ========================================================= */

function showPage(page) {
    document.querySelectorAll(".page, .addons-page, .voice-page, .final-page")
        .forEach(section => {
            section.classList.remove("active");
        });

    if (page) {
        page.classList.add("active");
    }
}


/* =========================================================
   DUCK COMMENTATOR
   ========================================================= */

function duckSays(message, duration = 3200) {

    if (!duckCommentator || !duckComment) return;

    duckComment.textContent = message;

    const positions = [
        { left: "50%", top: "24%" },
        { left: "32%", top: "38%" },
        { left: "68%", top: "34%" },
        { left: "42%", top: "62%" },
        { left: "60%", top: "58%" },
        { left: "50%", top: "72%" }
    ];

    const position =
        positions[Math.floor(Math.random() * positions.length)];

    duckCommentator.style.left = position.left;
    duckCommentator.style.top = position.top;

    duckCommentator.classList.remove("show");

    void duckCommentator.offsetWidth;

    duckCommentator.classList.add("show");

    if (commentatorDuck) {

        commentatorDuck.style.animation = "none";

        void commentatorDuck.offsetWidth;

        commentatorDuck.style.animation =
            "commentatorDuck 0.7s ease-in-out";
    }

    clearTimeout(window.duckTimeout);

    window.duckTimeout = setTimeout(() => {

        duckCommentator.classList.remove("show");

    }, duration);
}


/* =========================================================
   INTRO ANIMATION
   ========================================================= */

setTimeout(() => {

    if (introText) {
        introText.style.opacity = "0";
    }

}, 1000);


setTimeout(() => {

    if (introText) {
        introText.style.display = "none";
    }

    if (seriousText) {
        seriousText.classList.add("show");
    }

}, 1500);


setTimeout(() => {

    if (intro) {
        intro.classList.add("hide");
    }

    if (mainPage) {
        mainPage.classList.add("active");
    }

    duckSays(
        "Bro just answer the question.",
        3500
    );

}, 3500);


/* =========================================================
   NO BUTTON — ESCAPE MODE
   ========================================================= */

let noEscapeCount = 0;

const noMessages = [
    "NO",
    "nope.",
    "nice try.",
    "nah 😭",
    "try again.",
    "you thought.",
    "absolutely not.",
    "bro...",
    "STOP 😭",
    "YOU CANNOT ESCAPE YES"
];


function moveNoButton() {

    if (!noBtn) return;

    noEscapeCount++;

    noBtn.style.position = "fixed";

    const buttonWidth = noBtn.offsetWidth || 120;
    const buttonHeight = noBtn.offsetHeight || 55;

    const maxX =
        Math.max(20, window.innerWidth - buttonWidth - 20);

    const maxY =
        Math.max(20, window.innerHeight - buttonHeight - 20);

    let randomX;
    let randomY;

    const yesRect =
        yesBtn ? yesBtn.getBoundingClientRect() : null;

    let attempts = 0;

    do {

        randomX =
            Math.floor(
                Math.random() * maxX
            );

        randomY =
            Math.floor(
                Math.random() * maxY
            );

        attempts++;

        if (!yesRect) break;

        const overlapsYes =
            randomX < yesRect.right &&
            randomX + buttonWidth > yesRect.left &&
            randomY < yesRect.bottom &&
            randomY + buttonHeight > yesRect.top;

        if (!overlapsYes) break;

    } while (attempts < 50);


    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;

    const messageIndex =
        Math.min(
            noEscapeCount,
            noMessages.length - 1
        );

    noBtn.textContent =
        noMessages[messageIndex];


    const duckMessages = [
        "Why are you running???",
        "Bro is actually escaping.",
        "You cannot avoid the question 😭",
        "JUST CLICK YES.",
        "The NO button has chosen violence.",
        "Bro PLEASE.",
        "There is literally only one correct answer."
    ];

    duckSays(
        duckMessages[
            Math.floor(
                Math.random() * duckMessages.length
            )
        ],
        2800
    );
}


/* =========================================================
   NO BUTTON EVENTS
   ========================================================= */

if (noBtn) {

    noBtn.addEventListener("mouseenter", () => {
        moveNoButton();
    });

    noBtn.addEventListener("mousemove", () => {

        if (Math.random() < 0.08) {
            moveNoButton();
        }

    });

    noBtn.addEventListener("click", (event) => {

        event.preventDefault();

        moveNoButton();

    });
}


/* =========================================================
   YES BUTTON — GROWING BUTTON
   ========================================================= */

let yesClickCount = 0;

const yesScales = [
    1,
    1.12,
    1.25,
    1.4,
    1.6,
    1.85,
    2.15,
    2.5
];


if (yesBtn) {

    yesBtn.addEventListener("click", () => {

        yesClickCount++;

        const scaleIndex =
            Math.min(
                yesClickCount,
                yesScales.length - 1
            );

        const scale =
            yesScales[scaleIndex];

        yesBtn.style.setProperty(
            "--yes-scale",
            scale
        );


        /* Final transition after several clicks */

        if (yesClickCount >= 3) {

            duckSays(
                "LET'S GOOOOOO 😭",
                2500
            );

        } else {

            duckSays(
                "YES is looking pretty convincing...",
                2200
            );

        }


        /* Move to add-ons */

        if (yesClickCount >= 1) {

            setTimeout(() => {

                if (mainPage) {
                    mainPage.classList.remove("active");
                }

                if (addonsPage) {
                    addonsPage.classList.add("active");
                }

                duckSays(
                    "Okayyy... now let's make the plan.",
                    3500
                );

            }, 700);

        }

    });

}


/* =========================================================
   ADD-ONS
   ========================================================= */

const selectedAddons = new Set();

const addonMessages = {

    shopping:
        "🛍️ Shopping added to the mission.",

    lunch:
        "🍜 Fuel acquired.",

    yap:
        "🗣️ Warning: mission duration may increase significantly.",

    wander:
        "🚶 No destination detected. Excellent."

};


const addonDuckMessages = {

    shopping:
        "Valid.",

    lunch:
        "Excellent. Food.",

    yap:
        "Oh no. This could take hours.",

    wander:
        "We have absolutely no plan."

};


if (addonOptions) {

    addonOptions.forEach(option => {

        option.addEventListener("click", () => {

            const type =
                option.dataset.option;

            if (!type) return;


            if (selectedAddons.has(type)) {

                selectedAddons.delete(type);

                option.classList.remove("selected");

            } else {

                selectedAddons.add(type);

                option.classList.add("selected");

            }


            if (selectionStatus) {

                if (selectedAddons.size === 0) {

                    selectionStatus.textContent =
                        "No additions selected yet.";

                } else {

                    selectionStatus.textContent =
                        `${selectedAddons.size} mission addition${selectedAddons.size > 1 ? "s" : ""} selected.`;

                }

            }


            if (addonMessages[type]) {

                duckSays(
                    addonDuckMessages[type],
                    2800
                );

            }

        });

    });

}


/* =========================================================
   DENGUE / CHAOS BUTTON
   ========================================================= */

let dengueActivated = false;


if (dengueBtn) {

    dengueBtn.addEventListener("click", () => {

        if (dengueActivated) return;

        dengueActivated = true;


        /* Select every normal option */

        addonOptions.forEach(option => {

            option.classList.add("selected");

            const type =
                option.dataset.option;

            if (type) {
                selectedAddons.add(type);
            }

        });


        /* Change button text */

        dengueBtn.innerHTML =
            "🐸 ALL OF THE ABOVE 😭 🐸";


        dengueBtn.classList.add("active");


        /* Trigger the existing wiggle animation */

        dengueBtn.classList.remove("dengue-wiggle");

        void dengueBtn.offsetWidth;

        dengueBtn.classList.add("dengue-wiggle");


        /* Status text */

        if (selectionStatus) {

            selectionStatus.textContent =
                "🐸 DENGUE RA PUMKA ACTIVATED — WE'RE DOING EVERYTHING. 😭";

        }


        /* Duck commentary */

        duckSays(
            "Ohh, you want to do EVERYTHING? So sweet of you.",
            4000
        );


        /* Existing speech bubble if present */

        const duckSpeech =
            document.querySelector(".duck-speech");

        if (duckSpeech) {

            duckSpeech.innerHTML =
                "Ohh, you want to do everything?<br><strong>So sweet of you.</strong> 🐥";

            duckSpeech.classList.add("duck-commenting");

        }


        /* Chaos mode */

        const addonsCard =
            document.querySelector(".addons-card");

        if (addonsCard) {
            addonsCard.classList.add("chaos-mode");
        }


        const bear =
            document.querySelector(".addon-bear");

        const cat =
            document.querySelector(".addon-cat");

        if (bear) {
            bear.classList.add("chaos-character");
        }

        if (cat) {
            cat.classList.add("chaos-character");
        }

    });

}


/* =========================================================
   CONTINUE BUTTON
   ========================================================= */

if (continueBtn) {

    continueBtn.addEventListener("click", () => {

        if (selectedAddons.size === 0) {

            continueBtn.classList.add("shake");

            setTimeout(() => {
                continueBtn.classList.remove("shake");
            }, 500);


            duckSays(
                "You have to choose at least one thing 😭",
                3000
            );

            return;

        }


        /* Move to voice page */

        if (addonsPage) {
            addonsPage.classList.remove("active");
        }

        if (voicePage) {
            voicePage.classList.add("active");
        }


        duckSays(
            "Say something for the official record.",
            3500
        );

    });

}


/* =========================================================
   FAKE MICROPHONE SYSTEM
   =========================================================

   IMPORTANT:
   There is NO microphone API here.

   No:
   navigator.mediaDevices
   getUserMedia()
   SpeechRecognition
   webkitSpeechRecognition

   Therefore:
   - No permission popup
   - No microphone access
   - No browser compatibility problem
   - Works directly on GitHub Pages

   The button simply performs a fake 4.5 second recording.
   ========================================================= */

let fakeRecording = false;
let speechCaptured = false;

const predeterminedStatement =
    "I would love to go out with you Adithya~";


function startFakeRecording() {

    if (fakeRecording) return;

    fakeRecording = true;
    speechCaptured = false;


    /* Reset result */

    if (speechResult) {

        speechResult.classList.remove("show");

    }


    if (spokenText) {

        spokenText.textContent = "";

    }


    /* Button recording state */

    if (micBtn) {

        micBtn.classList.add("recording");

        micBtn.classList.add("fake-recording");

        micBtn.innerHTML =
            "🔴";

        micBtn.setAttribute(
            "aria-label",
            "Recording..."
        );

    }


    /* Status */

    if (micStatus) {

        micStatus.textContent =
            "Recording extremely important information...";

        micStatus.classList.add("recording-status");

    }


    /* Duck commentary */

    duckSays(
        "Okay okay... I'm listening. 👀",
        4200
    );


    /*
       Fake recording progress.

       We don't actually record anything.
       The animation simply makes it LOOK like
       something important is happening.
    */

    let elapsed = 0;

    const recordingDuration = 4500;

    const interval = 500;


    const recordingTimer =
        setInterval(() => {

            elapsed += interval;

            if (micStatus) {

                const remaining =
                    Math.max(
                        0,
                        Math.ceil(
                            (recordingDuration - elapsed) / 1000
                        )
                    );

                if (remaining > 0) {

                    micStatus.textContent =
                        `Recording... ${remaining}s`;

                }

            }

        }, interval);


    /* Finish fake recording */

    setTimeout(() => {

        clearInterval(recordingTimer);

        finishFakeRecording();

    }, recordingDuration);

}


/* =========================================================
   FINISH FAKE RECORDING
   ========================================================= */

function finishFakeRecording() {

    fakeRecording = false;
    speechCaptured = true;


    /* Stop recording animation */

    if (micBtn) {

        micBtn.classList.remove("recording");

        micBtn.classList.remove("fake-recording");

        micBtn.innerHTML =
            "✓";

        micBtn.setAttribute(
            "aria-label",
            "Recording complete"
        );

    }


    /* Status */

    if (micStatus) {

        micStatus.classList.remove("recording-status");

        micStatus.textContent =
            "Statement successfully recorded. ✓";

    }


    /* Display predetermined statement */

    if (spokenText) {

        spokenText.textContent =
            predeterminedStatement;

    }


    if (speechResult) {

        speechResult.classList.add("show");

    }


    /* Enable finalization */

    if (finalizeBtn) {

        finalizeBtn.disabled = false;

        finalizeBtn.classList.add("ready");

    }


    /* Duck commentary */

    duckSays(
        "Statement received. Very important.",
        3500
    );

}


/* =========================================================
   MICROPHONE BUTTON
   ========================================================= */

if (micBtn) {

    micBtn.addEventListener("click", () => {

        if (fakeRecording) return;

        startFakeRecording();

    });

}


/* =========================================================
   FINALIZE MISSION
   ========================================================= */

if (finalizeBtn) {

    finalizeBtn.addEventListener("click", () => {

        if (!speechCaptured) {

            finalizeBtn.classList.add("shake");

            setTimeout(() => {

                finalizeBtn.classList.remove("shake");

            }, 500);


            if (micStatus) {

                micStatus.textContent =
                    "You forgot to submit your extremely important statement 😭";

            }


            duckSays(
                "Bro. You forgot the statement. 😭",
                3200
            );

            return;

        }


        /* Move to final page */

        if (voicePage) {

            voicePage.classList.remove("active");

        }


        if (finalPage) {

            finalPage.classList.add("active");

        }


        duckSays(
            "MISSION SUCCESSFUL. 🫡",
            4500
        );


        /* Optional little celebration */

        document.body.classList.add("mission-complete");

    });

}


/* =========================================================
   SAFETY RESET
   ========================================================= */

/*
   If the page is resized while the NO button is outside
   the screen, bring it back into view.
*/

window.addEventListener("resize", () => {

    if (!noBtn) return;

    if (noBtn.style.position !== "fixed") return;

    const rect =
        noBtn.getBoundingClientRect();

    let x = rect.left;
    let y = rect.top;

    const maxX =
        window.innerWidth - rect.width - 10;

    const maxY =
        window.innerHeight - rect.height - 10;

    x = Math.max(10, Math.min(x, maxX));
    y = Math.max(10, Math.min(y, maxY));

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

});


/* =========================================================
   FINAL CONSOLE MESSAGE
   ========================================================= */

console.log(
    "31st Invitation loaded — fake microphone mode enabled."
);