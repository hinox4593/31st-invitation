/* =========================================================
   31ST INVITATION WEBSITE
   COMPLETE SCRIPT
   ========================================================= */

console.log("31st Invitation website loaded successfully.");


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const intro = document.getElementById("intro");
const introText = document.getElementById("introText");
const seriousText = document.getElementById("seriousText");

const mainPage = document.getElementById("mainPage");
const addonsPage = document.getElementById("addonsPage");
const voicePage = document.getElementById("voicePage");
const finalPage = document.getElementById("finalPage");


/* =========================================================
   PAGE 1 ELEMENTS
   ========================================================= */

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");


/* =========================================================
   DUCK COMMENTATOR
   ========================================================= */

const duckCommentator =
    document.getElementById("duckCommentator");

const duckComment =
    document.getElementById("duckComment");

const commentatorDuck =
    document.querySelector(".commentator-duck");


function duckSays(message, duration = 3200) {

    if (!duckCommentator || !duckComment) {
        return;
    }

    duckComment.textContent = message;

    const positions = [

        {
            left: "50%",
            top: "24%"
        },

        {
            left: "32%",
            top: "38%"
        },

        {
            left: "68%",
            top: "34%"
        },

        {
            left: "42%",
            top: "62%"
        },

        {
            left: "60%",
            top: "58%"
        },

        {
            left: "50%",
            top: "72%"
        }

    ];

    const position =
        positions[
            Math.floor(
                Math.random() * positions.length
            )
        ];

    duckCommentator.style.left =
        position.left;

    duckCommentator.style.top =
        position.top;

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
   INTRO
   ========================================================= */

if (intro) {

    setTimeout(() => {

        if (introText) {
            introText.style.opacity = "0";
        }

        if (seriousText) {
            seriousText.classList.add("show");
        }

    }, 1600);


    setTimeout(() => {

        intro.classList.add("hide");

        if (mainPage) {
            mainPage.classList.add("active");
        }

        duckSays(
            "Bro just answer the question.",
            3500
        );

    }, 3500);

}


/* =========================================================
   PAGE 1
   YES BUTTON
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

    yesBtn.style.setProperty(
        "--yes-scale",
        "1"
    );


    yesBtn.addEventListener(
        "click",
        () => {

            yesClickCount++;

            const index =
                Math.min(
                    yesClickCount,
                    yesScales.length - 1
                );

            const scale =
                yesScales[index];

            yesBtn.style.setProperty(
                "--yes-scale",
                scale
            );


            if (noBtn) {
                noBtn.style.display = "none";
            }


            duckSays(
                "LET'S GOOOOOO 🐥",
                2500
            );


            setTimeout(() => {

                if (mainPage) {
                    mainPage.classList.remove(
                        "active"
                    );
                }

                if (addonsPage) {
                    addonsPage.classList.add(
                        "active"
                    );
                }

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 700);

        }
    );

}


/* =========================================================
   PAGE 1
   NO BUTTON ESCAPE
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


const duckNoComments = [

    "Why are you running???",

    "Bro is actually escaping.",

    "You cannot avoid the question 😭",

    "JUST CLICK YES."

];


function moveNoButton() {

    if (!noBtn) {
        return;
    }


    noEscapeCount++;


    noBtn.style.position = "fixed";


    const padding = 30;

    const buttonWidth =
        noBtn.offsetWidth || 120;

    const buttonHeight =
        noBtn.offsetHeight || 55;


    const maxX =
        window.innerWidth -
        buttonWidth -
        padding;

    const maxY =
        window.innerHeight -
        buttonHeight -
        padding;


    let randomX =
        Math.random() *
        Math.max(maxX - padding, padding) +
        padding;


    let randomY =
        Math.random() *
        Math.max(maxY - padding, padding) +
        padding;


    /* Avoid putting NO directly on YES */

    if (yesBtn) {

        const yesRect =
            yesBtn.getBoundingClientRect();


        let attempts = 0;

        while (
            randomX >
                yesRect.left - 100 &&
            randomX <
                yesRect.right + 100 &&
            randomY >
                yesRect.top - 100 &&
            randomY <
                yesRect.bottom + 100 &&
            attempts < 20
        ) {

            randomX =
                Math.random() *
                Math.max(
                    maxX - padding,
                    padding
                ) +
                padding;

            randomY =
                Math.random() *
                Math.max(
                    maxY - padding,
                    padding
                ) +
                padding;

            attempts++;

        }

    }


    noBtn.style.left =
        `${randomX}px`;

    noBtn.style.top =
        `${randomY}px`;


    const messageIndex =
        Math.min(
            noEscapeCount,
            noMessages.length - 1
        );


    noBtn.textContent =
        noMessages[messageIndex];


    const duckMessage =
        duckNoComments[
            Math.floor(
                Math.random() *
                duckNoComments.length
            )
        ];


    duckSays(
        duckMessage,
        2600
    );

}


/* Mouse hover */

if (noBtn) {

    noBtn.addEventListener(
        "mouseenter",
        moveNoButton
    );


    noBtn.addEventListener(
        "mouseover",
        moveNoButton
    );


    noBtn.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            moveNoButton();

        }
    );

}


/* =========================================================
   PAGE 2
   ADD-ONS
   ========================================================= */

const addonOptions =
    document.querySelectorAll(
        ".addon-option"
    );

const continueBtn =
    document.getElementById(
        "continueBtn"
    );

const selectionStatus =
    document.getElementById(
        "selectionStatus"
    );

const dengueBtn =
    document.getElementById(
        "dengueBtn"
    );


const selectedAddons =
    new Set();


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


addonOptions.forEach(
    (option) => {

        option.addEventListener(
            "click",
            () => {

                const type =
                    option.dataset.option;


                if (
                    selectedAddons.has(type)
                ) {

                    selectedAddons.delete(
                        type
                    );

                    option.classList.remove(
                        "selected"
                    );

                }

                else {

                    selectedAddons.add(
                        type
                    );

                    option.classList.add(
                        "selected"
                    );


                    if (
                        addonMessages[type]
                    ) {

                        duckSays(
                            addonMessages[type],
                            2800
                        );

                    }


                    if (
                        addonDuckMessages[type]
                    ) {

                        setTimeout(
                            () => {

                                duckSays(
                                    addonDuckMessages[
                                        type
                                    ],
                                    2800
                                );

                            },
                            500
                        );

                    }

                }


                updateAddonStatus();

            }
        );

    }
);


/* =========================================================
   ADD-ON STATUS
   ========================================================= */

function updateAddonStatus() {

    if (!selectionStatus) {
        return;
    }


    if (selectedAddons.size === 0) {

        selectionStatus.textContent =
            "Nothing selected yet.";

    }

    else {

        selectionStatus.textContent =
            `${selectedAddons.size} mission option${
                selectedAddons.size > 1
                    ? "s"
                    : ""
            } selected.`;

    }


    if (continueBtn) {

        continueBtn.disabled =
            selectedAddons.size === 0;

    }

}


/* =========================================================
   DENGUE RA PUMKA
   ========================================================= */

if (dengueBtn) {

    dengueBtn.addEventListener(
        "click",
        () => {

            /* Select everything */

            addonOptions.forEach(
                (option) => {

                    option.classList.add(
                        "selected"
                    );

                    const type =
                        option.dataset.option;

                    if (type) {
                        selectedAddons.add(
                            type
                        );
                    }

                }
            );


            dengueBtn.classList.add(
                "active"
            );


            dengueBtn.innerHTML =
                "🐸 ALL OF THE ABOVE 😭 🐸";


            /* IMPORTANT:
               Keep the original wiggle animation */

            dengueBtn.classList.remove(
                "dengue-wiggle"
            );

            void dengueBtn.offsetWidth;

            dengueBtn.classList.add(
                "dengue-wiggle"
            );


            if (selectionStatus) {

                selectionStatus.textContent =
                    "🐸 DENGUE RA PUMKA ACTIVATED — WE'RE DOING EVERYTHING. 😭";

            }


            if (continueBtn) {

                continueBtn.disabled =
                    false;

            }


            duckSays(
                "Ohh, you want to do EVERYTHING? So sweet of you.",
                4200
            );


            const duckSpeech =
                document.querySelector(
                    ".duck-speech"
                );


            if (duckSpeech) {

                duckSpeech.innerHTML =
                    "Ohh, you want to do everything?<br><strong>So sweet of you.</strong> 🐥";

                duckSpeech.classList.add(
                    "duck-commenting"
                );

            }


            const addonsCard =
                document.querySelector(
                    ".addons-card"
                );


            if (addonsCard) {

                addonsCard.classList.add(
                    "chaos-mode"
                );

            }


            document
                .querySelectorAll(
                    ".addon-bear, .addon-cat"
                )
                .forEach(
                    (character) => {

                        character.classList.add(
                            "chaos-character"
                        );

                    }
                );

        }
    );

}


/* =========================================================
   PAGE 2 CONTINUE
   ========================================================= */

if (continueBtn) {

    continueBtn.addEventListener(
        "click",
        () => {

            if (
                selectedAddons.size === 0
            ) {

                continueBtn.classList.add(
                    "shake"
                );


                setTimeout(
                    () => {

                        continueBtn.classList.remove(
                            "shake"
                        );

                    },
                    500
                );


                duckSays(
                    "You have to choose at least one thing 😭",
                    2800
                );


                return;

            }


            if (addonsPage) {

                addonsPage.classList.remove(
                    "active"
                );

            }


            if (voicePage) {

                voicePage.classList.add(
                    "active"
                );

            }


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });


            duckSays(
                "Say something for the official record.",
                3500
            );

        }
    );

}


/* =========================================================
   PAGE 3
   MICROPHONE / SPEECH
   ========================================================= */

const micBtn =
    document.getElementById(
        "micBtn"
    );

const micStatus =
    document.getElementById(
        "micStatus"
    );

const speechResult =
    document.getElementById(
        "speechResult"
    );

const spokenText =
    document.getElementById(
        "spokenText"
    );

const finalizeBtn =
    document.getElementById(
        "finalizeBtn"
    );


let speechCaptured = false;

let microphonePermissionGranted =
    false;

let recognition = null;

let recognitionRunning = false;


/* =========================================================
   SPEECH RECOGNITION SUPPORT
   ========================================================= */

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


if (SpeechRecognition) {

    recognition =
        new SpeechRecognition();


    recognition.continuous =
        false;

    recognition.interimResults =
        false;

    recognition.lang =
        "en-US";


    recognition.onstart =
        () => {

            recognitionRunning =
                true;


            if (micBtn) {

                micBtn.classList.add(
                    "recording"
                );

            }


            if (micStatus) {

                micStatus.textContent =
                    "🎙️ Listening... say something!";

            }


            duckSays(
                "I'm listening... 👀",
                2500
            );

        };


    recognition.onresult =
        (event) => {

            recognitionRunning =
                false;


            let transcript = "";


            if (
                event.results &&
                event.results.length > 0
            ) {

                transcript =
                    event.results[0][0]
                        .transcript;

            }


            console.log(
                "Speech detected:",
                transcript
            );


            /*

               We don't actually display
               the transcript.

               The website uses the predetermined
               official-record message.

            */


            showSuccessfulSpeech();


        };


    recognition.onerror =
        (event) => {

            console.warn(
                "Speech recognition error:",
                event.error
            );


            recognitionRunning =
                false;


            if (micBtn) {

                micBtn.classList.remove(
                    "recording"
                );

            }


            /*
               IMPORTANT:

               permission errors should NOT
               permanently trap the user.
            */

            if (
                event.error ===
                "not-allowed"
            ) {

                if (micStatus) {

                    micStatus.textContent =
                        "🎙️ Microphone permission was blocked. You can still continue.";

                }


                duckSays(
                    "The browser said no 😭 You can still continue.",
                    3500
                );

                return;

            }


            if (
                event.error ===
                "no-speech"
            ) {

                if (micStatus) {

                    micStatus.textContent =
                        "🎙️ I didn't hear anything. Try the button again.";

                }


                duckSays(
                    "Bro... SAY SOMETHING 😭",
                    3000
                );

                return;

            }


            if (micStatus) {

                micStatus.textContent =
                    "🎙️ Mic had a tiny meltdown. Try again.";

            }


            duckSays(
                "The microphone is being dramatic. 😭",
                3000
            );

        };


    recognition.onend =
        () => {

            recognitionRunning =
                false;


            if (micBtn) {

                micBtn.classList.remove(
                    "recording"
                );

            }


            /*
               Don't overwrite a successful result.
            */

            if (!speechCaptured) {

                if (micStatus) {

                    micStatus.textContent =
                        "🎙️ Ready for another attempt.";

                }

            }

        };

}


/* =========================================================
   SHOW SUCCESSFUL SPEECH
   ========================================================= */

function showSuccessfulSpeech() {

    speechCaptured =
        true;


    if (micBtn) {

        micBtn.classList.remove(
            "recording"
        );

        micBtn.classList.add(
            "success"
        );

    }


    if (micStatus) {

        micStatus.textContent =
            "🎙️ Statement successfully recorded.";

    }


    /*
       This is the predetermined
       official record text.
    */

    setTimeout(
        () => {

            if (speechResult) {

                speechResult.classList.add(
                    "show"
                );

            }


            if (spokenText) {

                spokenText.textContent =
                    "I would love to go out with you Adithya~";

            }

        },
        500
    );


    duckSays(
        "Statement received. Very important.",
        3500
    );

}


/* =========================================================
   REQUEST MICROPHONE PERMISSION
   ========================================================= */

async function requestMicrophonePermission() {

    if (
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
    ) {

        console.warn(
            "getUserMedia is not supported."
        );

        return false;

    }


    try {

        /*
           THIS is what explicitly triggers
           the browser microphone permission.
        */

        const stream =
            await navigator.mediaDevices.getUserMedia(
                {
                    audio: true
                }
            );


        microphonePermissionGranted =
            true;


        console.log(
            "Microphone permission granted."
        );


        /*
           We only needed the stream to
           obtain permission.

           SpeechRecognition handles
           the actual recording.
        */

        stream
            .getTracks()
            .forEach(
                (track) => {
                    track.stop();
                }
            );


        return true;

    }

    catch (error) {

        console.error(
            "Microphone permission error:",
            error
        );


        microphonePermissionGranted =
            false;


        if (micStatus) {

            if (
                error.name ===
                "NotAllowedError"
            ) {

                micStatus.textContent =
                    "🎙️ Microphone permission was denied. Please allow the mic in your browser.";

            }

            else {

                micStatus.textContent =
                    "🎙️ Couldn't access the microphone.";

            }

        }


        duckSays(
            "Bro, the browser blocked my microphone 😭",
            3500
        );


        return false;

    }

}


/* =========================================================
   MICROPHONE BUTTON
   ========================================================= */

if (micBtn) {

    micBtn.addEventListener(
        "click",
        async () => {

            /*
               Prevent multiple simultaneous
               recognition sessions.
            */

            if (recognitionRunning) {

                return;

            }


            /*
               If we've already captured speech,
               don't restart unnecessarily.
            */

            if (speechCaptured) {

                duckSays(
                    "Already recorded. Very official.",
                    2800
                );

                return;

            }


            /*
               FIRST:
               Explicitly request microphone access.
            */

            const permission =
                await requestMicrophonePermission();


            /*
               If permission is denied,
               DON'T trap the page.

               We can still let the user
               continue through the invitation.
            */

            if (!permission) {

                if (micStatus) {

                    micStatus.textContent =
                        "🎙️ Mic unavailable — you can still continue.";

                }


                return;

            }


            /*
               SECOND:
               Start speech recognition.
            */

            if (!recognition) {

                /*
                   Browser doesn't support
                   SpeechRecognition.

                   Give a graceful fallback.
                */

                if (micStatus) {

                    micStatus.textContent =
                        "🎙️ Speech recognition isn't supported here.";

                }


                duckSays(
                    "This browser can't understand speech, but we're not stopping the mission 😭",
                    4000
                );


                setTimeout(
                    () => {

                        showSuccessfulSpeech();

                    },
                    900
                );


                return;

            }


            try {

                recognition.start();

            }

            catch (error) {

                console.warn(
                    "Recognition could not start:",
                    error
                );


                /*
                   If recognition is already
                   running, don't crash.
                */

                if (
                    error.name ===
                    "InvalidStateError"
                ) {

                    return;

                }


                if (micStatus) {

                    micStatus.textContent =
                        "🎙️ Couldn't start listening. Try again.";

                }

            }

        }
    );

}


/* =========================================================
   FINALIZE BUTTON
   ========================================================= */

if (finalizeBtn) {

    finalizeBtn.addEventListener(
        "click",
        () => {

            /*
               If speech hasn't been captured,
               DON'T permanently trap the page.
            */

            if (!speechCaptured) {

                /*
                   Give the user a final chance
                   to interact with the mic.
                */

                if (micStatus) {

                    micStatus.textContent =
                        "🎙️ Please tap the microphone first.";

                }


                if (micBtn) {

                    micBtn.classList.add(
                        "shake"
                    );


                    setTimeout(
                        () => {

                            micBtn.classList.remove(
                                "shake"
                            );

                        },
                        500
                    );

                }


                duckSays(
                    "Bro. The microphone button. Right there. 😭",
                    3500
                );


                return;

            }


            /*
               SUCCESS
            */

            if (voicePage) {

                voicePage.classList.remove(
                    "active"
                );

            }


            if (finalPage) {

                finalPage.classList.add(
                    "active"
                );

            }


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });


            duckSays(
                "MISSION SUCCESSFUL. 🐥",
                4000
            );

        }
    );

}


/* =========================================================
   EXTRA SAFETY:
   IF USER LEAVES PAGE 3 AND COMES BACK
   ========================================================= */

window.addEventListener(
    "beforeunload",
    () => {

        if (
            recognition &&
            recognitionRunning
        ) {

            try {

                recognition.stop();

            }

            catch (error) {

                console.warn(
                    error
                );

            }

        }

    }
);


/* =========================================================
   INITIAL STATE
   ========================================================= */

if (addonsPage) {

    addonsPage.classList.remove(
        "active"
    );

}

if (voicePage) {

    voicePage.classList.remove(
        "active"
    );

}

if (finalPage) {

    finalPage.classList.remove(
        "active"
    );
}


if (continueBtn) {

    continueBtn.disabled =
        true;

}


console.log(
    "All invitation systems initialized."
);