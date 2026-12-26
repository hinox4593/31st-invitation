// ============================================================
// 31ST INVITATION — COMPLETE SCRIPT
// ============================================================

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================================
  // DOM REFERENCES
  // ==========================================================

  const intro = document.getElementById("intro");
  const introDuck = document.querySelector(".intro-duck");
  const duckNormal = document.querySelector(".duck-normal");
  const duckSerious = document.querySelector(".duck-serious");

  const introText = document.getElementById("introText");
  const seriousText = document.getElementById("seriousText");

  const mainPage = document.getElementById("mainPage");
  const addonsPage = document.getElementById("addonsPage");
  const voicePage = document.getElementById("voicePage");
  const finalPage = document.getElementById("finalPage");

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
  const commentatorDuck = document.querySelector(".commentator-duck");
  const duckComment = document.getElementById("duckComment");

  const duckSpeech = document.querySelector(".duck-speech");

  // ==========================================================
  // BASIC SAFETY CHECK
  // ==========================================================

  console.log("31st Invitation website loaded successfully.");

  // ==========================================================
  // DUCK COMMENTATOR
  // ==========================================================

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

    // Restart animation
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

  // ==========================================================
  // INTRO
  // ==========================================================

  setTimeout(() => {
    if (duckNormal) {
      duckNormal.style.opacity = "0";
    }

    if (duckSerious) {
      duckSerious.style.opacity = "1";
    }

    if (introText) {
      introText.style.opacity = "0";
    }

    if (seriousText) {
      seriousText.style.opacity = "1";
    }
  }, 1600);

  setTimeout(() => {
    if (intro) {
      intro.classList.add("hide");
    }

    if (mainPage) {
      mainPage.classList.add("active");
    }

    duckSays("Bro just answer the question.", 3500);
  }, 3500);

  // ==========================================================
  // NO BUTTON — ESCAPE MODE
  // ==========================================================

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
    if (!noBtn || !yesBtn) return;

    noEscapeCount++;

    // Switch to fixed positioning after first escape
    noBtn.style.position = "fixed";

    const buttonWidth = noBtn.offsetWidth || 100;
    const buttonHeight = noBtn.offsetHeight || 50;

    const maxX = Math.max(
      10,
      window.innerWidth - buttonWidth - 20
    );

    const maxY = Math.max(
      10,
      window.innerHeight - buttonHeight - 20
    );

    let x;
    let y;

    // Try to avoid placing NO directly over YES
    let attempts = 0;

    do {
      x = Math.random() * maxX;
      y = Math.random() * maxY;
      attempts++;

      const yesRect = yesBtn.getBoundingClientRect();

      const noRect = {
        left: x,
        right: x + buttonWidth,
        top: y,
        bottom: y + buttonHeight
      };

      const overlap =
        noRect.right > yesRect.left - 40 &&
        noRect.left < yesRect.right + 40 &&
        noRect.bottom > yesRect.top - 40 &&
        noRect.top < yesRect.bottom + 40;

      if (!overlap || attempts > 20) {
        break;
      }

    } while (true);

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // Change text
    const messageIndex = Math.min(
      noEscapeCount - 1,
      noMessages.length - 1
    );

    noBtn.textContent = noMessages[messageIndex];

    // Duck commentary
    const duckMessages = [
      "Why are you running???",
      "Bro is actually escaping.",
      "You cannot avoid the question 😭",
      "JUST CLICK YES.",
      "Why are we doing this 😭",
      "The button is trying to escape destiny.",
      "BRO.",
      "This is getting ridiculous."
    ];

    duckSays(
      duckMessages[
        Math.floor(Math.random() * duckMessages.length)
      ],
      3000
    );
  }

  // Mouse enters NO button
  if (noBtn) {
    noBtn.addEventListener("mouseenter", () => {
      moveNoButton();
    });

    // Extra proximity detection
    document.addEventListener("mousemove", (event) => {
      const rect = noBtn.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distance = Math.sqrt(
        Math.pow(event.clientX - centerX, 2) +
        Math.pow(event.clientY - centerY, 2)
      );

      if (distance < 100) {
        moveNoButton();
      }
    });

    // Clicking NO also escapes
    noBtn.addEventListener("click", (event) => {
      event.preventDefault();
      moveNoButton();
    });
  }

  // ==========================================================
  // YES BUTTON — PROGRESSIVE GROWTH
  // ==========================================================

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
    // Initial scale
    yesBtn.style.setProperty("--yes-scale", "1");

    yesBtn.addEventListener("click", () => {

      yesClickCount++;

      const scaleIndex = Math.min(
        yesClickCount,
        yesScales.length - 1
      );

      const scale = yesScales[scaleIndex];

      yesBtn.style.setProperty(
        "--yes-scale",
        scale
      );

      // Hide NO once YES is selected
      if (noBtn) {
        noBtn.style.display = "none";
      }

      duckSays("LET'S GOOOO.", 3000);

      // Move to add-ons page
      setTimeout(() => {

        if (mainPage) {
          mainPage.classList.remove("active");
        }

        if (addonsPage) {
          addonsPage.classList.add("active");
        }

      }, 700);
    });
  }

  // ==========================================================
  // ADD-ONS
  // ==========================================================

  const selectedAddons = new Set();

  const optionMessages = {
    shopping: "🛍️ Shopping added to the mission.",
    lunch: "🍜 Fuel acquired.",
    yap: "🗣️ Warning: mission duration may increase significantly.",
    wander: "🚶 No destination detected. Excellent."
  };

  const duckAddonMessages = {
    shopping: "Valid.",
    lunch: "Excellent. Food.",
    yap: "Oh no. This could take hours.",
    wander: "We have absolutely no plan."
  };

  addonOptions.forEach((option) => {

    option.addEventListener("click", () => {

      const optionName =
        option.dataset.option;

      if (!optionName) return;

      // Toggle selection
      if (selectedAddons.has(optionName)) {

        selectedAddons.delete(optionName);

        option.classList.remove("selected");

      } else {

        selectedAddons.add(optionName);

        option.classList.add("selected");

        if (optionMessages[optionName]) {
          selectionStatus.textContent =
            optionMessages[optionName];
        }

        if (duckAddonMessages[optionName]) {
          duckSays(
            duckAddonMessages[optionName],
            3000
          );
        }
      }

      // Update status if nothing selected
      if (selectedAddons.size === 0) {
        selectionStatus.textContent =
          "Choose at least one thing.";
      }
    });
  });

  // ==========================================================
  // DENGUE RA PUMKA — CHAOS BUTTON
  // ==========================================================

  if (dengueBtn) {

    dengueBtn.addEventListener("click", () => {

      // Add every normal option
      addonOptions.forEach((option) => {

        const optionName =
          option.dataset.option;

        if (optionName) {
          selectedAddons.add(optionName);
        }

        option.classList.add("selected");
      });

      // Permanent activation
      dengueBtn.classList.add("active");

      dengueBtn.innerHTML =
        "🐸 ALL OF THE ABOVE 😭 🐸";

      // Trigger the exact wiggle animation
      dengueBtn.classList.remove("dengue-wiggle");

      void dengueBtn.offsetWidth;

      dengueBtn.classList.add("dengue-wiggle");

      selectionStatus.textContent =
        "🐸 DENGUE RA PUMKA ACTIVATED — WE'RE DOING EVERYTHING. 😭";

      // Duck commentary
      duckSays(
        "Ohh, you want to do EVERYTHING? So sweet of you.",
        4500
      );

      // Attached duck speech bubble
      if (duckSpeech) {
        duckSpeech.innerHTML =
          "Ohh, you want to do everything?<br>" +
          "<strong>So sweet of you.</strong> 🐥";

        duckSpeech.classList.add("duck-commenting");
      }

      // Chaos mode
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

  // ==========================================================
  // CONTINUE BUTTON
  // ==========================================================

  if (continueBtn) {

    continueBtn.addEventListener("click", () => {

      if (selectedAddons.size === 0) {

        continueBtn.classList.remove("shake");

        void continueBtn.offsetWidth;

        continueBtn.classList.add("shake");

        selectionStatus.textContent =
          "You have to choose at least one thing 😭";

        duckSays(
          "You have to choose something first 😭",
          3000
        );

        return;
      }

      // Move to voice page
      if (addonsPage) {
        addonsPage.classList.remove("active");
      }

      if (voicePage) {
        voicePage.classList.add("active");
      }

      duckSays(
        "Say something for the official record.",
        4000
      );
    });
  }

  // ==========================================================
  // MICROPHONE / SPEECH RECOGNITION
  // ==========================================================

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  let recognition = null;
  let speechCaptured = false;

  if (micBtn) {

    micBtn.addEventListener("click", async () => {

      // Prevent multiple simultaneous recordings
      if (micBtn.classList.contains("recording")) {
        return;
      }

      // ------------------------------------------------------
      // CHECK MICROPHONE SUPPORT
      // ------------------------------------------------------

      if (
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {

        micStatus.textContent =
          "Your browser doesn't support microphone access here. 😭";

        duckSays(
          "Bro's browser doesn't know how microphones work. 😭",
          3500
        );

        return;
      }

      // ------------------------------------------------------
      // CHECK SPEECH RECOGNITION SUPPORT
      // ------------------------------------------------------

      if (!SpeechRecognition) {

        micStatus.textContent =
          "Speech recognition isn't supported by this browser.";

        duckSays(
          "The microphone exists, but your browser is being dramatic.",
          3500
        );

        return;
      }

      try {

        // ----------------------------------------------------
        // EXPLICITLY REQUEST MICROPHONE PERMISSION
        // ----------------------------------------------------

        const stream =
          await navigator.mediaDevices.getUserMedia({
            audio: true
          });

        console.log(
          "Microphone permission granted."
        );

        // We only needed the stream to trigger permission.
        // SpeechRecognition will handle the actual listening.
        stream
          .getTracks()
          .forEach((track) => track.stop());

        // ----------------------------------------------------
        // RECORDING UI
        // ----------------------------------------------------

        micBtn.classList.add("recording");

        micBtn.textContent = "🔴";

        micStatus.textContent =
          "Listening... say something for the official record.";

        speechResult.classList.remove("show");

        spokenText.textContent = "";

        speechCaptured = false;

        duckSays(
          "Interesting... I'm listening. 👀",
          3500
        );

        // ----------------------------------------------------
        // CREATE SPEECH RECOGNITION
        // ----------------------------------------------------

        recognition =
          new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = "en-US";

        // ----------------------------------------------------
        // RECOGNITION START
        // ----------------------------------------------------

        recognition.onstart = () => {

          console.log(
            "Speech recognition started."
          );

          micStatus.textContent =
            "Listening... say something for the official record.";
        };

        // ----------------------------------------------------
        // SPEECH RESULT
        // ----------------------------------------------------

        recognition.onresult = (event) => {

          const transcript =
            event.results[0][0].transcript;

          console.log(
            "Actual speech:",
            transcript
          );

          speechCaptured = true;

          // --------------------------------------------------
          // PREDETERMINED UI RESPONSE
          // --------------------------------------------------

          setTimeout(() => {

            spokenText.textContent =
              "I would love to go out with you Adithya~";

            speechResult.classList.add("show");

            micStatus.textContent =
              "Statement successfully recorded. ✓";

            micBtn.classList.remove(
              "recording"
            );

            micBtn.textContent = "🎙️";

            duckSays(
              "Statement received. Very important.",
              3500
            );

          }, 700);
        };

        // ----------------------------------------------------
        // RECOGNITION ERROR
        // ----------------------------------------------------

        recognition.onerror = (event) => {

          console.log(
            "Speech recognition error:",
            event.error
          );

          micBtn.classList.remove(
            "recording"
          );

          micBtn.textContent = "🎙️";

          if (
            event.error === "not-allowed"
          ) {

            micStatus.textContent =
              "Microphone permission was denied. Please allow it and try again.";

            duckSays(
              "BRO YOU HAVE TO LET ME HEAR YOU 😭",
              4000
            );

          } else if (
            event.error === "no-speech"
          ) {

            micStatus.textContent =
              "I didn't hear anything. Try again.";

            duckSays(
              "I heard absolutely nothing. 😭",
              3000
            );

          } else {

            micStatus.textContent =
              "The microphone is being dramatic. Try again. 😭";

            duckSays(
              "The microphone has chosen violence.",
              3000
            );
          }
        };

        // ----------------------------------------------------
        // RECOGNITION END
        // ----------------------------------------------------

        recognition.onend = () => {

          micBtn.classList.remove(
            "recording"
          );

          micBtn.textContent = "🎙️";

          if (!speechCaptured) {

            micStatus.textContent =
              "Recording ended. Try again if needed.";
          }
        };

        // ----------------------------------------------------
        // START RECOGNITION
        // ----------------------------------------------------

        recognition.start();

      } catch (error) {

        console.error(
          "Microphone permission error:",
          error
        );

        micBtn.classList.remove(
          "recording"
        );

        micBtn.textContent = "🎙️";

        // ----------------------------------------------------
        // PERMISSION DENIED
        // ----------------------------------------------------

        if (
          error.name === "NotAllowedError"
        ) {

          micStatus.textContent =
            "Microphone permission was denied. Allow microphone access and try again.";

          duckSays(
            "You denied the microphone 😭",
            3500
          );

        // ----------------------------------------------------
        // NO MICROPHONE
        // ----------------------------------------------------

        } else if (
          error.name === "NotFoundError"
        ) {

          micStatus.textContent =
            "No microphone was found on this device.";

          duckSays(
            "Where did the microphone go bro 😭",
            3500
          );

        // ----------------------------------------------------
        // OTHER ERROR
        // ----------------------------------------------------

        } else {

          micStatus.textContent =
            "Couldn't access the microphone. Please try again.";

          duckSays(
            "Something went wrong with the microphone. 😭",
            3500
          );
        }
      }
    });
  }

  // ==========================================================
  // FINALIZE MISSION
  // ==========================================================

  if (finalizeBtn) {

    finalizeBtn.addEventListener("click", () => {

      if (!speechCaptured) {

        finalizeBtn.classList.remove("shake");

        void finalizeBtn.offsetWidth;

        finalizeBtn.classList.add("shake");

        micStatus.textContent =
          "You forgot to submit your extremely important statement 😭";

        duckSays(
          "Bro. You forgot the statement. 😭",
          3500
        );

        return;
      }

      // ------------------------------------------------------
      // SHOW FINAL PAGE
      // ------------------------------------------------------

      if (voicePage) {
        voicePage.classList.remove("active");
      }

      if (finalPage) {
        finalPage.classList.add("active");
      }

      duckSays(
        "MISSION SUCCESSFUL.",
        4500
      );

      // Optional final celebration
      document.body.classList.add(
        "mission-complete"
      );
    });
  }

});