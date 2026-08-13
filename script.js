const questions = [
  {
    question: "What does HTML stand for?",
    a: "Hyper Text Markup Language",
    b: "High Text Machine Language",
    c: "Hyperlink Text Management Language",
    d: "Home Tool Markup Language",
    correct: "a",
    isSelected: false,
    selectedAnswer: "",
  },
  {
    question: "Which language is used to style web pages?",
    a: "JavaScript",
    b: "HTML",
    c: "CSS",
    d: "Python",
    correct: "c",
    isSelected: false,
    selectedAnswer: "",
  },
  {
    question: "Which method adds an element to the end of an array?",
    a: "push()",
    b: "pop()",
    c: "shift()",
    d: "slice()",
    correct: "a",
    isSelected: false,
    selectedAnswer: "",
  },
  {
    question: "What does DOM stand for?",
    a: "Document Object Model",
    b: "Data Object Model",
    c: "Document Order Method",
    d: "Digital Object Management",
    correct: "a",
    isSelected: false,
    selectedAnswer: "",
  },
  {
    question: "Which symbol is used for strict equality in JavaScript?",
    a: "=",
    b: "==",
    c: "===",
    d: "!==",
    correct: "c",
    isSelected: false,
    selectedAnswer: "",
  },
];

let Ques = 1;
let index = 0;
let score = 0;

let opt1 = document.querySelector(".option1");
opt1.addEventListener("click", () => {
  if (questions[index].correct === "a") {
    questions[index].isSelected = true;
    questions[index].selectedAnswer = "a";
    score++;
    document.querySelector(".score-board").innerHTML =
      `Score ${score} out of ${questions.length}`;
    opt1.style.backgroundColor = "lightgreen";
    opt1.disabled = true;
    opt2.disabled = true;
    opt3.disabled = true;
    opt4.disabled = true;
  } else {
    questions[index].isSelected = true;
    questions[index].selectedAnswer = "a";
    opt1.style.backgroundColor = "red";
    opt1.disabled = true;
    opt2.disabled = true;
    opt3.disabled = true;
    opt4.disabled = true;
  }
});

let opt2 = document.querySelector(".option2");
opt2.addEventListener("click", () => {
  if (questions[index].correct === "b") {
    questions[index].isSelected = true;
    questions[index].selectedAnswer = "b";
    score++;
    document.querySelector(".score-board").innerHTML =
      `Score ${score} out of ${questions.length}`;
    opt2.style.backgroundColor = "lightgreen";
    opt1.disabled = true;
    opt2.disabled = true;
    opt3.disabled = true;
    opt4.disabled = true;
  } else {
    questions[index].isSelected = true;
    questions[index].selectedAnswer = "b";
    opt2.style.backgroundColor = "red";
    opt1.disabled = true;
    opt2.disabled = true;
    opt3.disabled = true;
    opt4.disabled = true;
  }
});

let opt3 = document.querySelector(".option3");
opt3.addEventListener("click", () => {
  if (questions[index].correct === "c") {
    questions[index].isSelected = true;
    questions[index].selectedAnswer = "c";
    score++;
    document.querySelector(".score-board").innerHTML =
      `Score ${score} out of ${questions.length}`;
    opt3.style.backgroundColor = "lightgreen";
    opt1.disabled = true;
    opt2.disabled = true;
    opt3.disabled = true;
    opt4.disabled = true;
  } else {
    questions[index].isSelected = true;
    questions[index].selectedAnswer = "c";
    opt3.style.backgroundColor = "red";
    opt1.disabled = true;
    opt2.disabled = true;
    opt3.disabled = true;
    opt4.disabled = true;
  }
});

let opt4 = document.querySelector(".option4");
opt4.addEventListener("click", () => {
  if (questions[index].correct === "d") {
    questions[index].isSelected = true;
    questions[index].selectedAnswer = "d";
    score++;
    document.querySelector(".score-board").innerHTML =
      `Score ${score} out of ${questions.length}`;
    opt4.style.backgroundColor = "lightgreen";
    opt1.disabled = true;
    opt2.disabled = true;
    opt3.disabled = true;
    opt4.disabled = true;
  } else {
    questions[index].isSelected = true;
    questions[index].selectedAnswer = "d";
    opt4.style.backgroundColor = "red";
    opt1.disabled = true;
    opt2.disabled = true;
    opt3.disabled = true;
    opt4.disabled = true;
  }
});

function renderQuestions() {
  document.querySelector(".header-text").innerHTML = `Question ${Ques}`;

  const questionText = document.querySelector(".question-text");
  questionText.innerHTML = questions[index].question;

  document.querySelector(".option1").innerHTML = questions[index].a;
  document.querySelector(".option2").innerHTML = questions[index].b;
  document.querySelector(".option3").innerHTML = questions[index].c;
  document.querySelector(".option4").innerHTML = questions[index].d;

  opt1.style.backgroundColor = "";
  opt2.style.backgroundColor = "";
  opt3.style.backgroundColor = "";
  opt4.style.backgroundColor = "";
  opt1.disabled = false;
  opt2.disabled = false;
  opt3.disabled = false;
  opt4.disabled = false;
}

renderQuestions();
nextButton();
backButton();

function nextButton() {
  document.querySelector(".next-btn").addEventListener("click", () => {
    if (index < questions.length && Ques < questions.length) {
      index++;
      Ques++;
      renderQuestions();
    } else {
      let lastShow = document.querySelector(".container");
      lastShow.innerHTML = `Score ${score} out of ${questions.length}`;
      lastShow.style.fontSize = "40px";
      lastShow.style.fontWeight = "bold";
    }

    if (questions[index].isSelected === true) {
      opt1.disabled = true;
      opt2.disabled = true;
      opt3.disabled = true;
      opt4.disabled = true;
    }

    if (questions[index].selectedAnswer === "a") {
      if (questions[index].selectedAnswer === questions[index].correct) {
        opt1.style.backgroundColor = "lightgreen";
      } else {
        opt1.style.backgroundColor = "red";
      }
    } else if (questions[index].selectedAnswer === "b") {
      if (questions[index].selectedAnswer === questions[index].correct) {
        opt2.style.backgroundColor = "lightgreen";
      } else {
        opt2.style.backgroundColor = "red";
      }
    } else if (questions[index].selectedAnswer === "c") {
      if (questions[index].selectedAnswer === questions[index].correct) {
        opt3.style.backgroundColor = "lightgreen";
      } else {
        opt3.style.backgroundColor = "red";
      }
    } else if (questions[index].selectedAnswer === "d") {
      if (questions[index].selectedAnswer === questions[index].correct) {
        opt4.style.backgroundColor = "lightgreen";
      } else {
        opt4.style.backgroundColor = "red";
      }
    }
  });
}

function backButton() {
  document.querySelector(".back-btn").addEventListener("click", () => {
    if (Ques > 1) {
      Ques--;
      index--;
      renderQuestions();
    }
    if (questions[index].isSelected === true) {
      opt1.disabled = true;
      opt2.disabled = true;
      opt3.disabled = true;
      opt4.disabled = true;
    }

    if (questions[index].selectedAnswer === "a") {
      if (questions[index].selectedAnswer === questions[index].correct) {
        opt1.style.backgroundColor = "lightgreen";
      } else {
        opt1.style.backgroundColor = "red";
      }
    } else if (questions[index].selectedAnswer === "b") {
      if (questions[index].selectedAnswer === questions[index].correct) {
        opt2.style.backgroundColor = "lightgreen";
      } else {
        opt2.style.backgroundColor = "red";
      }
    } else if (questions[index].selectedAnswer === "c") {
      if (questions[index].selectedAnswer === questions[index].correct) {
        opt3.style.backgroundColor = "lightgreen";
      } else {
        opt3.style.backgroundColor = "red";
      }
    } else if (questions[index].selectedAnswer === "d") {
      if (questions[index].selectedAnswer === questions[index].correct) {
        opt4.style.backgroundColor = "lightgreen";
      } else {
        opt4.style.backgroundColor = "red";
      }
    }
  });
}

document.querySelector(".score-board").innerHTML =
  `Score ${score} out of ${questions.length}`;
