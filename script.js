/* =========================================================
   ELEMENT REFERENCES
========================================================= */


/* Intro */

const intro =
  document.getElementById("intro");

const introText =
  document.getElementById("introText");

const seriousText =
  document.getElementById("seriousText");


/* Page 1 */

const mainPage =
  document.getElementById("mainPage");

const yesBtn =
  document.getElementById("yesBtn");

const noBtn =
  document.getElementById("noBtn");


/* Page 2 */

const addonsPage =
  document.getElementById("addonsPage");

const addonOptions =
  document.querySelectorAll(
    ".addon-option"
  );

const dengueBtn =
  document.getElementById("dengueBtn");

const selectionStatus =
  document.getElementById(
    "selectionStatus"
  );

const continueBtn =
  document.getElementById(
    "continueBtn"
  );


/* Page 3 */

const voicePage =
  document.getElementById("voicePage");

const micBtn =
  document.getElementById("micBtn");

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


/* Page 4 */

const finalPage =
  document.getElementById(
    "finalPage"
  );


/* Duck commentator */

const duckCommentator =
  document.getElementById(
    "duckCommentator"
  );

const duckComment =
  document.getElementById(
    "duckComment"
  );

const commentatorDuck =
  document.querySelector(
    ".commentator-duck"
  );


/* =========================================================
   DUCK COMMENTATOR
========================================================= */

function duckSays(
  message,
  duration = 3200
) {

  if (
    !duckCommentator ||
    !duckComment
  ) {
    return;
  }


  /*
    Set message.
  */

  duckComment.textContent =
    message;


  /*
    Possible positions around
    the centre of the screen.
  */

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


  /*
    Pick a random position.
  */

  const position =
    positions[
      Math.floor(
        Math.random() *
        positions.length
      )
    ];


  duckCommentator.style.left =
    position.left;

  duckCommentator.style.top =
    position.top;


  /*
    Reset animation.
  */

  duckCommentator.classList.remove(
    "show"
  );

  void duckCommentator.offsetWidth;

  duckCommentator.classList.add(
    "show"
  );


  /*
    Make the duck react.
  */

  if (commentatorDuck) {

    commentatorDuck.style.animation =
      "none";

    void commentatorDuck.offsetWidth;

    commentatorDuck.style.animation =
      "commentatorDuck 0.7s ease-in-out";
  }


  /*
    Hide after duration.
  */

  clearTimeout(
    window.duckTimeout
  );

  window.duckTimeout =
    setTimeout(
      () => {

        duckCommentator.classList.remove(
          "show"
        );

      },
      duration
    );
}


/* =========================================================
   INTRO
========================================================= */


/*
  First:
  normal duck says "Hey..."
*/

setTimeout(
  () => {

    intro.classList.add(
      "serious"
    );

  },
  1600
);


/*
  Then reveal Page 1.
*/

setTimeout(
  () => {

    intro.classList.add(
      "hidden"
    );

    mainPage.classList.add(
      "show"
    );


    /*
      Duck immediately starts
      judging the situation.
    */

    setTimeout(
      () => {

        duckSays(
          "Bro just answer the question."
        );

      },
      700
    );

  },
  3500
);


/* =========================================================
   PAGE 1 — NO BUTTON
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


/*
  Move NO button.
*/

function moveNoButton() {

  if (!noBtn) {
    return;
  }


  noEscapeCount++;


  /*
    Turn fixed so it can
    escape anywhere.
  */

  noBtn.style.position =
    "fixed";


  const padding = 25;


  const maxX =
    window.innerWidth -
    noBtn.offsetWidth -
    padding;


  const maxY =
    window.innerHeight -
    noBtn.offsetHeight -
    padding;


  let x;
  let y;


  const yesRect =
    yesBtn.getBoundingClientRect();


  /*
    Try to keep NO away
    from YES.
  */

  let attempts = 0;


  do {

    x =
      padding +
      Math.random() *
      Math.max(
        0,
        maxX - padding
      );


    y =
      padding +
      Math.random() *
      Math.max(
        0,
        maxY - padding
      );


    attempts++;


    const tooClose =
      x <
        yesRect.right + 100 &&

      x + noBtn.offsetWidth >
        yesRect.left - 100 &&

      y <
        yesRect.bottom + 100 &&

      y + noBtn.offsetHeight >
        yesRect.top - 100;


    if (!tooClose) {
      break;
    }

  } while (
    attempts < 30
  );


  noBtn.style.left =
    `${x}px`;

  noBtn.style.top =
    `${y}px`;


  /*
    Change NO text.
  */

  const messageIndex =
    Math.min(
      noEscapeCount,
      noMessages.length - 1
    );


  noBtn.textContent =
    noMessages[
      messageIndex
    ];


  /*
    Duck commentary.
  */

  const duckMessages = [

    "Why are you running???",

    "Bro is actually escaping.",

    "You cannot avoid the question 😭",

    "JUST CLICK YES."

  ];


  duckSays(
    duckMessages[
      Math.min(
        noEscapeCount - 1,
        duckMessages.length - 1
      )
    ]
  );
}


/* =========================================================
   NO BUTTON — HOVER
========================================================= */

if (noBtn) {

  noBtn.addEventListener(
    "mouseenter",
    moveNoButton
  );


  /*
    Mouse proximity escape.
  */

  document.addEventListener(
    "mousemove",
    (event) => {

      if (
        !mainPage ||
        !mainPage.classList.contains(
          "show"
        )
      ) {
        return;
      }


      const rect =
        noBtn.getBoundingClientRect();


      const centerX =
        rect.left +
        rect.width / 2;


      const centerY =
        rect.top +
        rect.height / 2;


      const distance =
        Math.sqrt(

          Math.pow(
            event.clientX -
            centerX,
            2
          )

          +

          Math.pow(
            event.clientY -
            centerY,
            2
          )

        );


      /*
        Gets harder to approach
        after every escape.
      */

      const threshold =
        Math.max(
          45,
          130 -
          noEscapeCount * 6
        );


      if (
        distance <
        threshold
      ) {

        moveNoButton();

      }

    }
  );


  /*
    Clicking NO also escapes.
  */

  noBtn.addEventListener(
    "click",
    (event) => {

      event.preventDefault();

      moveNoButton();

    }
  );

}


/* =========================================================
   PAGE 1 — YES BUTTON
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

  /*
    Set initial scale.
  */

  yesBtn.style.setProperty(
    "--yes-scale",
    "1"
  );


  yesBtn.addEventListener(
    "click",
    () => {

      yesClickCount++;


      const scale =
        yesScales[
          Math.min(
            yesClickCount,
            yesScales.length - 1
          )
        ];


      /*
        IMPORTANT:
        Use CSS variable rather than
        directly overwriting transform.
      */

      yesBtn.style.setProperty(
        "--yes-scale",
        scale
      );


      /*
        Remove NO.
      */

      if (noBtn) {

        noBtn.style.display =
          "none";

      }


      /*
        Duck celebrates.
      */

      duckSays(
        "LET'S GOOOO.",
        3000
      );


      /*
        Move to Page 2.
      */

      setTimeout(
        () => {

          mainPage.classList.remove(
            "show"
          );


          addonsPage.classList.add(
            "show"
          );


          setTimeout(
            () => {

              duckSays(
                "Okay, what are we adding?"
              );

            },
            500
          );

        },
        700
      );

    }
  );

}


/* =========================================================
   PAGE 2 — ADDONS
========================================================= */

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


/*
  Normal addon buttons.
*/

addonOptions.forEach(
  (button) => {

    button.addEventListener(
      "click",
      () => {

        const option =
          button.dataset.option;


        /*
          Toggle selection.
        */

        if (
          selectedAddons.has(
            option
          )
        ) {

          selectedAddons.delete(
            option
          );

          button.classList.remove(
            "selected"
          );

        } else {

          selectedAddons.add(
            option
          );

          button.classList.add(
            "selected"
          );


          /*
            Status message.
          */

          if (
            addonMessages[option]
          ) {

            selectionStatus.textContent =
              addonMessages[option];

          }


          /*
            Duck commentary.
          */

          if (
            option === "shopping"
          ) {

            duckSays(
              "Valid."
            );

          }


          if (
            option === "lunch"
          ) {

            duckSays(
              "Excellent. Food."
            );

          }


          if (
            option === "yap"
          ) {

            duckSays(
              "Oh no. This could take hours."
            );

          }


          if (
            option === "wander"
          ) {

            duckSays(
              "We have absolutely no plan."
            );

          }

        }


        /*
          Continue state.
        */

        if (
          selectedAddons.size > 0
        ) {

          continueBtn.classList.add(
            "ready"
          );

          continueBtn.textContent =
            "Continue →";

        } else {

          continueBtn.classList.remove(
            "ready"
          );

          continueBtn.textContent =
            "Choose something first";

          selectionStatus.textContent =
            "Select whatever sounds fun.";

        }

      }
    );

  }
);


/* =========================================================
   DENGUE RA PUMKA
========================================================= */

let dengueActivated =
  false;


if (dengueBtn) {

  dengueBtn.addEventListener(
    "click",
    () => {

      /*
        Permanent.
      */

      if (
        dengueActivated
      ) {

        return;

      }


      dengueActivated =
        true;


      /*
        Select EVERYTHING.
      */

      addonOptions.forEach(
        (button) => {

          const option =
            button.dataset.option;


          selectedAddons.add(
            option
          );


          button.classList.add(
            "selected"
          );

        }
      );


      /*
        Activate button.
      */

      dengueBtn.classList.add(
        "active"
      );


      dengueBtn.classList.remove(
        "dengue-wiggle"
      );


      void dengueBtn.offsetWidth;


      dengueBtn.classList.add(
        "dengue-wiggle"
      );


      dengueBtn.innerHTML =
        "🐸 ALL OF THE ABOVE 😭 🐸";


      /*
        Status.
      */

      selectionStatus.textContent =
        "🐸 DENGUE RA PUMKA ACTIVATED — WE'RE DOING EVERYTHING. 😭";


      /*
        Duck commentary.
      */

      duckSays(
        "Ohh, you want to do EVERYTHING? So sweet of you.",
        3800
      );


      /*
        Attached duck speech.
      */

      const addonDuck =
        document.querySelector(
          ".addon-duck"
        );


      if (addonDuck) {

        const existing =
          addonDuck.querySelector(
            ".duck-speech"
          );


        if (existing) {

          existing.remove();

        }


        const speech =
          document.createElement(
            "div"
          );


        speech.className =
          "duck-speech";


        speech.innerHTML =
          `
            Ohh, you want to do everything?<br>
            <strong>So sweet of you.</strong> 🐥
          `;


        addonDuck.appendChild(
          speech
        );


        addonDuck.classList.add(
          "duck-commenting"
        );

      }


      /*
        Chaos mode.
      */

      if (addonsPage) {

        const card =
          addonsPage.querySelector(
            ".addons-card"
          );


        const bear =
          addonsPage.querySelector(
            ".addon-bear"
          );


        const cat =
          addonsPage.querySelector(
            ".addon-cat"
          );


        if (card) {

          card.classList.remove(
            "chaos-mode"
          );


          void card.offsetWidth;


          card.classList.add(
            "chaos-mode"
          );

        }


        if (bear) {

          bear.classList.add(
            "chaos-character"
          );

        }


        if (cat) {

          cat.classList.add(
            "chaos-character"
          );

        }

      }


      /*
        Continue is now ready.
      */

      continueBtn.classList.add(
        "ready"
      );

      continueBtn.textContent =
        "Continue →";

    }
  );

}


/* =========================================================
   PAGE 2 — CONTINUE
========================================================= */

if (continueBtn) {

  continueBtn.addEventListener(
    "click",
    () => {

      /*
        No selection.
      */

      if (
        selectedAddons.size === 0
      ) {

        continueBtn.textContent =
          "You have to choose at least one thing 😭";


        continueBtn.animate(

          [
            {
              transform:
                "translateX(0)"
            },

            {
              transform:
                "translateX(-8px)"
            },

            {
              transform:
                "translateX(8px)"
            },

            {
              transform:
                "translateX(-5px)"
            },

            {
              transform:
                "translateX(5px)"
            },

            {
              transform:
                "translateX(0)"
            }
          ],

          {
            duration:
              400
          }

        );


        return;
      }


      /*
        Move to voice page.
      */

      addonsPage.classList.remove(
        "show"
      );


      voicePage.classList.add(
        "show"
      );


      setTimeout(
        () => {

          duckSays(
            "Say something for the official record."
          );

        },
        600
      );

    }
  );

}


/* =========================================================
   PAGE 3 — SPEECH RECOGNITION
========================================================= */

let recognition =
  null;

let speechCaptured =
  false;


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


  /*
    Recording started.
  */

  recognition.onstart =
    () => {

      micBtn.classList.add(
        "recording"
      );


      micStatus.textContent =
        "Listening...";


      duckSays(
        "Interesting...",
        2200
      );

    };


  /*
    Result received.
  */

  recognition.onresult =
    (event) => {

      const transcript =
        event
          .results[0][0]
          .transcript;


      console.log(
        "Speech received:",
        transcript
      );


      /*
        We intentionally use the
        predetermined funny statement
        for the official record.
      */

      setTimeout(
        () => {

          spokenText.textContent =
            "I would love to go out with you Adithya~";


          speechResult.classList.add(
            "show"
          );


          speechCaptured =
            true;


          micStatus.textContent =
            "Statement successfully recorded. ✓";


          duckSays(
            "Statement received. Very important.",
            3200
          );

        },
        700
      );

    };


  /*
    Recording ended.
  */

  recognition.onend =
    () => {

      micBtn.classList.remove(
        "recording"
      );


      if (!speechCaptured) {

        micStatus.textContent =
          "Processing extremely important information...";

      }

    };


  /*
    Recognition error.
  */

  recognition.onerror =
    (event) => {

      console.log(
        "Speech recognition error:",
        event.error
      );


      micBtn.classList.remove(
        "recording"
      );


      micStatus.textContent =
        "Couldn't hear that. The microphone is being dramatic. 😭";

    };

}


/* =========================================================
   MICROPHONE BUTTON
========================================================= */

if (micBtn) {

  micBtn.addEventListener(
    "click",
    () => {

      /*
        Already captured.
      */

      if (speechCaptured) {

        return;

      }


      /*
        Browser supports
        SpeechRecognition.
      */

      if (recognition) {

        try {

          recognition.start();

        } catch (error) {

          console.log(
            "Recognition already active."
          );

        }

      } else {

        /*
          Fallback for browsers
          without SpeechRecognition.
        */

        spokenText.textContent =
          "I would love to go out with you Adithya~";


        speechResult.classList.add(
          "show"
        );


        speechCaptured =
          true;


        micStatus.textContent =
          "Statement successfully recorded. ✓";


        duckSays(
          "Statement received. Very important."
        );

      }

    }
  );

}


/* =========================================================
   PAGE 3 — FINALIZE
========================================================= */

if (finalizeBtn) {

  finalizeBtn.addEventListener(
    "click",
    () => {

      /*
        No statement yet.
      */

      if (!speechCaptured) {

        micStatus.textContent =
          "You forgot to submit your extremely important statement 😭";


        micBtn.animate(

          [
            {
              transform:
                "translateX(0)"
            },

            {
              transform:
                "translateX(-8px)"
            },

            {
              transform:
                "translateX(8px)"
            },

            {
              transform:
                "translateX(-5px)"
            },

            {
              transform:
                "translateX(5px)"
            },

            {
              transform:
                "translateX(0)"
            }
          ],

          {
            duration:
              400
          }

        );


        return;

      }


      /*
        Move to final page.
      */

      voicePage.classList.remove(
        "show"
      );


      finalPage.classList.add(
        "show"
      );


      /*
        Final duck announcement.
      */

      setTimeout(
        () => {

          duckSays(
            "MISSION SUCCESSFUL.",
            3500
          );

        },
        700
      );

    }
  );

}


/* =========================================================
   DEBUG
========================================================= */

console.log(
  "31st Invitation website loaded successfully."
);