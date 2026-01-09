// Get DOM elements
const sceneImage = document.getElementById("sceneImage");
const storyText = document.getElementById("storyText");
const choices = document.getElementById("choices");

// Function called when player makes a choice
function choose(option) {

  // PATH 1 – PHISHING (player clicked the suspicious message)
  if (option === 1) {
    sceneImage.src = "assets/phishing.gif";
    storyText.textContent =
      "You clicked the message and entered your personal details. Your account was compromised.";

    // Next choices
    choices.innerHTML = `
      <button onclick="choose(3)">Try to recover account</button>
      <button onclick="choose(4)">Ignore the problem</button>
    `;
  }

  // PATH 2 – SAFE (player ignored the message)
  else if (option === 2) {
    sceneImage.src = "assets/safe.gif";
    storyText.textContent =
      "You reported the message and stayed safe. Great job protecting your data!";

    // Next choice
    choices.innerHTML = `
      <button onclick="choose(5)">Continue browsing safely</button>
    `;
  }

  // PATH 3 – RECOVERY
  else if (option === 3) {
    sceneImage.src = "assets/ending.gif";
    storyText.textContent =
      "You changed your passwords and enabled security measures. Lesson learned!";

    endGame();
  }

  // PATH 4 – IGNORE AND FAIL
  else if (option === 4) {
    sceneImage.src = "assets/hacked.gif";
    storyText.textContent =
      "Your account was fully hacked. Ignoring cyber threats is dangerous.";

    endGame();
  }

  // PATH 5 – SAFE ENDING
  else if (option === 5) {
    sceneImage.src = "assets/ending.gif";
    storyText.textContent =
      "You enjoy the internet safely and responsibly. Well done!";

    endGame();
  }
}

// Function to show "Play Again" button at the end
function endGame() {
  choices.innerHTML = `
    <button onclick="location.reload()">Play Again</button>
  `;
}
