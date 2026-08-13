const questions = [
  {
    question: "What does HTML stand for?",
    a: "Hyper Text Markup Language",
    b: "High Text Machine Language",
    c: "Hyperlink Text Management Language",
    d: "Home Tool Markup Language",
    correct: "a",
  },
  {
    question: "Which language is used to style web pages?",
    a: "JavaScript",
    b: "HTML",
    c: "CSS",
    d: "Python",
    correct: "c",
  },
  {
    question: "Which method adds an element to the end of an array?",
    a: "push()",
    b: "pop()",
    c: "shift()",
    d: "slice()",
    correct: "a",
  },
  {
    question: "What does DOM stand for?",
    a: "Document Object Model",
    b: "Data Object Model",
    c: "Document Order Method",
    d: "Digital Object Management",
    correct: "a",
  },
  {
    question: "Which symbol is used for strict equality in JavaScript?",
    a: "=",
    b: "==",
    c: "===",
    d: "!==",
    correct: "c",
  },
];

let Ques = 1;
let index = 0;

function renderQuestions() {
  document.querySelector(".header-text").innerHTML = `Question ${Ques}`;

  const questionText = document.querySelector(".question-text");
  questionText.innerHTML = questions[index].question;

  document.querySelector(".option1").innerHTML = questions[index].a;
  document.querySelector(".option2").innerHTML = questions[index].b;
  document.querySelector(".option3").innerHTML = questions[index].c;
  document.querySelector(".option4").innerHTML = questions[index].d;
}

renderQuestions();

document.querySelector(".next-btn").addEventListener("click", () => {
  if (index < questions.length && Ques < questions.length) {
    index++;
    Ques++;
    renderQuestions();
  } else {
    console.log("The Questions is End");
  }
});

document.querySelector(".back-btn").addEventListener("click", () => {
  if (Ques === questions[index] - 1) {
    Ques++;
    index++;
    renderQuestions();
  } else {
    if (Ques > 1) {
        index--;
        Ques--;
        renderQuestions();
    }else{
        console.log('heelo')
    }
  }
});
