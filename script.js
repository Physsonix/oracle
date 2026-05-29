const answers = [
  "The stars align in your favor.",
  "The moon is uncertain… try again later.",
  "Yes — but destiny demands patience.",
  "No… the cosmos is not impressed.",
  "A pigeon has confirmed it: yes.",
  "The answer is hidden inside your homework.",
  "Signs point to chaos, not clarity.",
  "Absolutely. The universe is bored enough to agree.",
  "A suspicious raccoon disagrees.",
  "Focus… and ask again with intention."
];

const emptyWarnings = [
  "Type a question, mortal.",
  "The Oracle cannot read blank thoughts.",
  "Even destiny requires a question.",
  "Silence is not a question.",
  "Ask something before the cosmos gets impatient."
];

function askOracle() {
  const input = document.getElementById("question").value.trim();
  const status = document.getElementById("status");
  const result = document.getElementById("result");

  // ❌ empty input check
  if (input === "") {
    status.innerText = "";
    result.innerText = emptyWarnings[Math.floor(Math.random() * emptyWarnings.length)];
    return;
  }

  // 🌀 thinking phase
  status.innerText = "Consulting ancient wisdom...";
  result.innerText = "";

  setTimeout(() => {
    const randomAnswer = answers[Math.floor(Math.random() * answers.length)];

    status.innerText = "📜 Prophecy:";
    result.innerText = randomAnswer;
  }, 2000);
}