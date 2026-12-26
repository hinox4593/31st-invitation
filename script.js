/* =========================================================
   31ST INVITATION WEBSITE
   FINAL SCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  console.log("31st Invitation website loaded successfully.");

  /* =========================================================
     ELEMENTS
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

  const duckCommentator = document.getElementById("duckCommentator");
  const commentatorDuck = document.querySelector(".commentator-duck");
  const duckComment = document.getElementById("duckComment");

  const addonOptions = document.querySelectorAll(".addon-option");
  const dengueBtn = document.getElementById("dengueBtn");
  const selectionStatus = document.getElementById("selectionStatus");
  const continueBtn = document.getElementById("continueBtn");

  const duckSpeech = document.querySelector(".duck-speech");

  const micBtn = document.getElementById("micBtn");
  const micStatus = document.getElementById("micStatus");
  const speechResult = document.getElementById("speechResult");
  const spokenText = document.getElementById("spokenText");
  const finalizeBtn = document.getElementById("finalizeBtn");

  /* =========================================================
     SAFETY CHECK
     ========================================================= */

  if (!intro || !mainPage || !addonsPage || !voicePage || !finalPage) {
    console.error("One or more main pages are missing from index.html.");
    return;
  }

  /* =========================================================
     PAGE HELPERS
     ========================================================= */

  function hideAllPages() {
    mainPage.classList.remove("active");
    addonsPage.classList.remove("active");
    voicePage.classList.remove("active");
    finalPage.classList.remove("active");
  }

  function showPage(page) {
    hideAllPages();
    page.classList.add("active");
  }

  /* =========================================================
     DUCK COMMENTATOR
     ========================================================= */

  let duckTimeout = null;

  function hideDuckCommentator() {
    if (!duckCommentator) return;

    clearTimeout(duckTimeout);
    duckCommentator.classList.remove("show");
    duckCommentator.style.opacity = "0";
    duckCommentator.style.pointerEvents = "none";
  }

  function duckSays(message, duration = 3000) {

    if (!duckCommentator || !duckComment) return;

    clearTimeout(duckTimeout);

    duckComment.textContent = message;

    const positions = [
      { left: "50%", top: "22%" },
      { left: "30%", top: "34%" },
      { left: "70%", top: "32%" },
      { left: "38%", top: "60%" },
      { left: "62%", top: "58%" },
      { left: "50%", top: "70%" }
    ];

    const position =
      positions[Math.floor(Math.random() * positions.length)];

    duckCommentator.style.left = position.left;
    duckCommentator.style.top = position.top;

    duckCommentator.style.opacity = "1";
    duckCommentator.style.pointerEvents = "none";

    duckCommentator.classList.remove("show");

    void duckCommentator.offsetWidth;

    duckCommentator.classList.add("show");

    if (commentatorDuck) {

      commentatorDuck.style.animation = "none";

      void commentatorDuck.offsetWidth;

      commentatorDuck.style.animation =
        "commentatorDuck 0.7s ease-in-out";
    }

    duckTimeout = setTimeout(() => {
      hideDuckCommentator();
    }, duration);
  }

  /* =========================================================
     INTRO
     ========================================================= */

  if (introText) {
    introText.textContent = "Hey...";
  }

  if (seriousText) {
    seriousText.style.opacity = "0";
  }

  setTimeout(() => {

    if (introText) {
      introText.style.opacity = "0";
    }

    if (seriousText) {
      seriousText.style.opacity = "1";
    }

  }, 1300);

  setTimeout(() => {

    intro.classList.add("hide");

    showPage(mainPage);

    setTimeout(() => {
      duckSays("Bro just answer the question.", 3000);
    }, 500);

  }, 3500);

  /* =========================================================
     YES BUTTON
     ========================================================= */

  let yesClickCount = 0;

  const yesScales = [
    1,
    1.12,
    1.25,
    1.40,
    1.60,
    1.85,
    2.15,
    2.50
  ];

  if (yesBtn) {

    yesBtn.style.setProperty("--yes-scale", "1");

    yesBtn.addEventListener("click", () => {

      yesClickCount++;

      const scale =
        yesScales[
          Math.min(
            yesClickCount,
            yesScales.length - 1
          )
        ];

      yesBtn.style.setProperty(
        "--yes-scale",
        scale
      );

      if (noBtn) {
        noBtn.style.display = "none";
      }

      hideDuckCommentator();

      duckSays(
        "LET'S GOOOO.",
        2500
      );

      setTimeout(() => {

        hideDuckCommentator();

        showPage(addonsPage);

        setTimeout(() => {
          duckSays(
            "Okayyy... mission expanded.",
            2800
          );
        }, 500);

      }, 900);

    });
  }

  /* =========================================================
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

  function moveNoButton() {

    if (!noBtn) return;

    noEscapeCount++;

    noBtn.style.position = "fixed";

    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const maxX =
      window.innerWidth - buttonWidth - 30;

    const maxY =
      window.innerHeight - buttonHeight - 30;

    let randomX =
      Math.random() * Math.max(maxX, 50);

    let randomY =
      Math.random() * Math.max(maxY, 50);

    randomX = Math.max(20, randomX);
    randomY = Math.max(20, randomY);

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;

    noBtn.textContent =
      noMessages[
        Math.min(
          noEscapeCount,
          noMessages.length - 1
        )
      ];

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
      ],
      2400
    );
  }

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

  function updateAddonStatus() {

    if (!selectionStatus) return;

    if (selectedAddons.size === 0) {

      selectionStatus.textContent =
        "Choose something first";

      if (continueBtn) {
        continueBtn.disabled = true;
      }

      return;
    }

    if (selectedAddons.size === 4) {

      selectionStatus.textContent =
        "Everything selected 😭";

    } else {

      selectionStatus.textContent =
        `${selectedAddons.size} mission option${
          selectedAddons.size === 1 ? "" : "s"
        } selected.`;
    }

    if (continueBtn) {
      continueBtn.disabled = false;
    }
  }

  addonOptions.forEach(option => {

    option.addEventListener("click", () => {

      const type =
        option.dataset.option;

      if (!type) return;

      option.classList.toggle("selected");

      if (selectedAddons.has(type)) {

        selectedAddons.delete(type);

      } else {

        selectedAddons.add(type);

        if (addonMessages[type]) {

          duckSays(
            addonMessages[type],
            2300
          );
        }

        if (addonDuckMessages[type]) {

          setTimeout(() => {

            duckSays(
              addonDuckMessages[type],
              2300
            );

          }, 800);
        }
      }

      updateAddonStatus();
    });

  });

  /* =========================================================
     DENGUE BUTTON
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

      /* Change button */

      dengueBtn.innerHTML =
        "🐸 ALL OF THE ABOVE 😭 🐸";

      dengueBtn.classList.add("active");

      /* Keep the requested wiggle */

      dengueBtn.classList.remove(
        "dengue-wiggle"
      );

      void dengueBtn.offsetWidth;

      dengueBtn.classList.add(
        "dengue-wiggle"
      );

      /* Status */

      if (selectionStatus) {

        selectionStatus.textContent =
          "🐸 DENGUE RA PUMKA ACTIVATED — WE'RE DOING EVERYTHING. 😭";
      }

      if (continueBtn) {
        continueBtn.disabled = false;
      }

      /* Duck's attached speech bubble */

      if (duckSpeech) {

        duckSpeech.innerHTML =
          "Ohh, you want to do everything?<br>" +
          "<strong>So sweet of you.</strong> 🐥";

        duckSpeech.classList.add(
          "duck-commenting"
        );
      }

      /* Chaos */

      const addonsCard =
        document.querySelector(".addons-card");

      if (addonsCard) {
        addonsCard.classList.add(
          "chaos-mode"
        );
      }

      document
        .querySelectorAll(
          ".addon-bear, .addon-cat"
        )
        .forEach(character => {

          character.classList.add(
            "chaos-character"
          );

        });

      duckSays(
        "Ohh, you want to do EVERYTHING? So sweet of you.",
        3200
      );

    });
  }

  updateAddonStatus();

  /* =========================================================
     CONTINUE TO PAGE 3
     IMPORTANT FIX:
     HIDE COMMENTATOR BEFORE PAGE SWITCH
     ========================================================= */

  if (continueBtn) {

    continueBtn.addEventListener("click", () => {

      if (selectedAddons.size === 0) {

        continueBtn.classList.remove(
          "shake"
        );

        void continueBtn.offsetWidth;

        continueBtn.classList.add(
          "shake"
        );

        duckSays(
          "You have to choose at least one thing 😭",
          2500
        );

        return;
      }

      /*
       * CRITICAL FIX:
       * Kill every old Page-2 commentator
       * BEFORE changing pages.
       */

      hideDuckCommentator();

      /*
       * Also remove any lingering commentator
       * speech state.
       */

      if (duckCommentator) {
        duckCommentator.classList.remove("show");
      }

      /*
       * Now move to Page 3.
       */

      showPage(voicePage);

      /*
       * Only AFTER Page 3 is visible,
       * show the official-record message.
       */

      setTimeout(() => {

        duckSays(
          "Say something for the official record.",
          3000
        );

      }, 650);

    });
  }

  /* =========================================================
     FAKE MICROPHONE RECORDING
     ========================================================= */

  let fakeRecording = false;

  if (micBtn) {

    micBtn.addEventListener("click", () => {

      if (fakeRecording) return;

      fakeRecording = true;

      /* Clear old result */

      if (speechResult) {
        speechResult.classList.remove(
          "show"
        );
      }

      if (spokenText) {
        spokenText.textContent = "";
      }

      /*
       * Recording state
       */

      micBtn.classList.add(
        "recording"
      );

      micBtn.classList.remove(
        "finished"
      );

      if (micStatus) {

        micStatus.textContent =
          "Listening... 🎙️";

      }

      duckSays(
        "Interesting... I'm listening.",
        2500
      );

      /*
       * Fake recording duration:
       * 4.5 seconds.
       */

      setTimeout(() => {

        micBtn.classList.remove(
          "recording"
        );

        micBtn.classList.add(
          "finished"
        );

        if (micStatus) {

          micStatus.textContent =
            "Statement recorded successfully. ✓";

        }

        /*
         * Predetermined text.
         * We DO NOT use the microphone.
         */

        setTimeout(() => {

          if (spokenText) {

            spokenText.textContent =
              "I would love to go out with you Adithya~";

          }

          if (speechResult) {

            speechResult.classList.add(
              "show"
            );

          }

          if (micStatus) {

            micStatus.textContent =
              "Official statement received. ✓";

          }

          duckSays(
            "Statement received. Very important.",
            2800
          );

          fakeRecording = false;

        }, 500);

      }, 4500);

    });
  }

  /* =========================================================
     FINALIZE MISSION
     ========================================================= */

  if (finalizeBtn) {

    finalizeBtn.addEventListener("click", () => {

      /*
       * The fake recording must be completed first.
       */

      if (fakeRecording) {

        finalizeBtn.classList.remove(
          "shake"
        );

        void finalizeBtn.offsetWidth;

        finalizeBtn.classList.add(
          "shake"
        );

        return;
      }

      /*
       * Check whether the predetermined statement
       * has appeared.
       */

      const hasStatement =
        speechResult &&
        speechResult.classList.contains("show");

      if (!hasStatement) {

        if (micStatus) {

          micStatus.textContent =
            "You forgot to submit your extremely important statement 😭";

        }

        finalizeBtn.classList.remove(
          "shake"
        );

        void finalizeBtn.offsetWidth;

        finalizeBtn.classList.add(
          "shake"
        );

        duckSays(
          "Bro. You forgot the statement. 😭",
          3000
        );

        return;
      }

      /*
       * Everything is complete.
       */

      hideDuckCommentator();

      showPage(finalPage);

      setTimeout(() => {

        duckSays(
          "MISSION SUCCESSFUL.",
          3000
        );

      }, 700);

    });
  }

  /* =========================================================
     PAGE VISIBILITY CLEANUP
     ========================================================= */

  /*
   * This prevents the commentator from accidentally
   * appearing over another page.
   */

  const pageObserver = new MutationObserver(() => {

    if (
      !mainPage.classList.contains("active") &&
      !addonsPage.classList.contains("active") &&
      !voicePage.classList.contains("active")
    ) {

      hideDuckCommentator();
    }

  });

  pageObserver.observe(
    mainPage,
    {
      attributes: true,
      attributeFilter: ["class"]
    }
  );

  pageObserver.observe(
    addonsPage,
    {
      attributes: true,
      attributeFilter: ["class"]
    }
  );

  pageObserver.observe(
    voicePage,
    {
      attributes: true,
      attributeFilter: ["class"]
    }
  );

});