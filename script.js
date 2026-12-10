/* ================================
  FUNCTION 1: PRONOUNCE GERMAN TEXT
================================= */

function speakGerman(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang="de-DE"
    speech.rate=0.85;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech)
}

/* ================================
FUNCTION 2: find all ponciation buttons
=======================================*/

 // find all buttons that have a data-speak atrribute //

const pronunciationButtons = document.querySelectorAll("button[data-speak]");

// repeat the action for every button

pronunciationButtons.forEach(button =>{
    button.addEventListener("click", function() {
        const word = this.dataset.speak;
        // send the word to our pronunciation function 
        speakGerman(word);

    })
})

// FUNCTION 3: show and hide examples 


/* =====================================
   FUNCTION 3: SHOW ONE EXAMPLES PANEL
===================================== */

// Find all Examples buttons
const exampleButtons = document.querySelectorAll(".examples-toggle");

exampleButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Find the examples belonging to this button
        const examples = this.nextElementSibling;

        // Check whether this panel is already open
        const isAlreadyOpen = !examples.hidden;

        // Close ALL examples panels
        document.querySelectorAll(".examples").forEach(panel => {
            panel.hidden = true;
        });

        // Reset all Examples buttons
        document.querySelectorAll(".examples-toggle").forEach(toggle => {
            toggle.setAttribute("aria-expanded", "false");
        });

        // Open the selected panel, unless it was already open
        if (!isAlreadyOpen) {

            examples.hidden = false;

            this.setAttribute("aria-expanded", "true");

        }

    });

});


/*===================================
  FUNCTION 4: MAKE EXAMPLES MOVABLE
  ==================================*/

  // find all examples boxes

  const examplePopups = document.querySelectorAll(".examples");
  examplePopups.forEach(popup => {

    // Use the heading as the dragging handle
    const handle = popup.querySelector("h3");

    if (!handle) return;

    let startX = 0;
    let startY = 0;

    let startLeft = 0;
    let startTop = 0;

    // START MOVING 

    handle.addEventListener("pointerdown", function(event) {
        if (event.pointerType === "mouse" && event.button !== 0) {
            return
        }

        event.preventDefault();
        startX = event.clientX;
        startY = event.clientY
        startLeft = popup.offsetLeft;
        startTop = popup.offsetTop;

        // Allow movement even for popups aligned to the rifht
        popup.style.right = "auto"; 

        // keep the pointer movements connected to the heading
        handle.setPointerCapture(event.pointerId);
    });

    // MOVE THE POPUP
    handle.addEventListener("pointermove", function(event) {
      if (!handle.hasPointerCapture(event.pointerId)) {
        return
      }

      const moveX = event.clientX - startX
      const moveY = event.clientY; - startY
      popup.style.left = (startLeft + moveX) + "px";
      popup.style.top = (startTop + moveY) + "px";
});

      // STOP MOVING

    handle.addEventListener("pointerup", function(event) {

        if (handle.hasPointerCapture(event.pointerId)) {
            handle.releasePointerCapture(event.pointerId);
        }

    });

});

/* =====================================
   FUNCTION 5: CLOSE EXAMPLES POPUP
===================================== */

// Find all examples boxes

const allExamples = document.querySelectorAll(".examples");

allExamples.forEach(popup => {

    // Create a new close button
    const closeButton = document.createElement("button");

    // Give the button its settings
    closeButton.type = "button";
    closeButton.className = "examples-close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close examples");

    // Insert the button inside the examples box
    popup.prepend(closeButton);

    // Close the popup when clicked
    closeButton.addEventListener("click", function(event) {

        event.stopPropagation();

        // Hide the examples box
        popup.hidden = true;

        // Update the Examples button
        const toggleButton = popup.previousElementSibling;

        if (toggleButton &&
            toggleButton.classList.contains("examples-toggle")) {

            toggleButton.setAttribute("aria-expanded", "false");

        }

    });

});