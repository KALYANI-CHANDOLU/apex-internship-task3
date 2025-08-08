const quiz = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Hot Mail", "How To Make Lasagna"],
    answer: 0
  },
  {
    question: "What year was JavaScript created?",
    options: ["1995", "2005", "2015"],
    answer: 0
  },
  {
    question: "Which tag is used to link CSS in HTML?",
    options: ["<css>", "<style>", "<link>"],
    answer: 2
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string"],
    answer: 0
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["/* comment */", "// comment", "<!-- comment -->"],
    answer: 1
  },
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheet", "Creative Style System", "Cascading Style Sheets"],
    answer: 2
  },
  {
    question: "Which of the following is a JavaScript data type?",
    options: ["Boolean", "Decimal", "Character"],
    answer: 0
  },
  {
    question: "Which property is used to change the background color in CSS?",
    options: ["bgcolor", "color", "background-color"],
    answer: 2
  },
  {
    question: "Which HTML tag is used to create a button?",
    options: ["<btn>", "<button>", "<click>"],
    answer: 1
  },
  {
    question: "Which method is used to output content in JavaScript?",
    options: ["console.write()", "document.log()", "console.log()"],
    answer: 2
  },
  {
    question: "Which CSS property controls the text size?",
    options: ["font-style", "text-size", "font-size"],
    answer: 2
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    options: ["<js>", "<javascript>", "<script>"],
    answer: 2
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    options: ["style", "css", "font"],
    answer: 0
  },
  {
    question: "Which is NOT a valid JavaScript loop?",
    options: ["for", "foreach", "while"],
    answer: 1
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Netscape", "Google", "Microsoft"],
    answer: 0
  },
  {
    question: "How do you call a function in JavaScript?",
    options: ["call myFunction()", "myFunction()", "execute myFunction"],
    answer: 1
  },
  {
    question: "Which operator is used to assign a value?",
    options: ["=", "==", "==="],
    answer: 0
  },
  {
    question: "Which event occurs when the user clicks an HTML element?",
    options: ["onmouseclick", "onchange", "onclick"],
    answer: 2
  },
  {
    question: "What is the correct way to write an array in JavaScript?",
    options: ["{1, 2, 3}", "(1, 2, 3)", "[1, 2, 3]"],
    answer: 2
  },
  {
    question: "How do you add a comment in CSS?",
    options: ["// comment", "<!-- comment -->", "/* comment */"],
    answer: 2
  }
];

let currentIndex = 0;

function loadQuestion() {
  const q = quiz[currentIndex];
  document.getElementById("question").textContent = `Q${currentIndex + 1}: ${q.question}`;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => {
      if (idx === q.answer) {
        alert("✅ Correct!");
      } else {
        alert("❌ Wrong!");
      }
    };
    optionsDiv.appendChild(btn);
  });
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < quiz.length) {
    loadQuestion();
  } else {
    document.getElementById("question").textContent = "🎉 Quiz Complete!";
    document.getElementById("options").innerHTML = "";
  }
}

// Joke API fetch
function getJoke() {
  fetch("https://official-joke-api.appspot.com/jokes/random")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").textContent = `${data.setup} — ${data.punchline}`;
    })
    .catch(err => {
      document.getElementById("joke").textContent = "Failed to load joke.";
    });
}

window.onload = loadQuestion;
