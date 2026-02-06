import quizMCQs from "./mcq.js";

// console.log(quizMCQs);
const displayQuiz = document.querySelector(".display-quiz .quiz-header h3");
const displayOpt = document.querySelector(".display-quiz .quiz-body ul");
const displayQusList = document.querySelector(".qus-list ul");
const displayAttemptQus = document.querySelector(".qus-attempt-list ul");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
let currentQue = 0;

const handleQuestion = () => {
  displayQuiz.textContent =
    `${currentQue + 1}) ` + quizMCQs[currentQue].question;
  displayOpt.innerHTML = "";

  quizMCQs[currentQue].options.forEach((option) => {
    let li = document.createElement("li");
    let input = document.createElement("input");
    let label = document.createElement("label");

    li.classList.add("py-3");

    input.type = "radio";
    input.name = currentQue;
    input.value = option;
    input.checked = quizMCQs[currentQue].yourans == option;
    li.appendChild(input);

    label.textContent = option;
    label.style.fontSize = "17px";
    label.classList.add("ps-2", "fw-semibold", "text-muted");

    li.appendChild(label);
    displayOpt.appendChild(li);
  });

  const options = document.querySelectorAll(
    '.display-quiz .quiz-body input[type="radio"]',
  );
  options.forEach((option) => {
    option.addEventListener("change", (e) => {
      const { name, value } = e.target;
      quizMCQs[name].yourans = value;
      updateAttemptQus();
    });
  });

  displayAttemptQus.innerHTML = "";
  quizMCQs.forEach((element, index) => {
    const li = document.createElement("li");
    li.classList.add("mx-2", "my-3");

    const num = index + 1 < 10 ? `0${index + 1}` : index + 1;

    const btn = document.createElement("button");
    let quizBtnColor = element.yourans ? "btn-success" : "btn-danger";
    btn.classList.add(
      "btn",
      "py-2",
      "rounded-3",
      "fw-medium",
      "quiz-btn",
      "btn-animate",
      quizBtnColor,
    );
    btn.textContent = num;

    li.appendChild(btn);
    displayAttemptQus.appendChild(li);
  });

  const quizButton = document.querySelectorAll(".quiz-btn");

  quizButton.forEach((element, index) => {
    element.addEventListener("click", (e) => {
      currentQue = index;
      handleQuestion();
    });
  });
};

handleQuestion();

const handleNext = () => {
  if (currentQue < quizMCQs.length - 1) {
    currentQue++;
    handleQuestion();
  }
};
const handlePrev = () => {
  if (currentQue > 0) {
    currentQue--;
    handleQuestion();
  }
};

next.addEventListener("click", handleNext);
prev.addEventListener("click", handlePrev);

const handleQusList = () => {
  quizMCQs.forEach((value, index) => {
    const li = document.createElement("li");
    li.classList.add("px-3", "py-2");
    li.innerHTML = `<button class="btn btn-outline-info fw-medium w-100 qus-list-btn btn-animate">Question ${index + 1}</button>`;
    displayQusList.appendChild(li);
  });
};

handleQusList();

const qusListButton = document.querySelectorAll(".qus-list-btn");

qusListButton.forEach((element, index) => {
  element.addEventListener("click", (e) => {
    currentQue = index;
    handleQuestion();
  });
});

const quizSubmitBtn = document.querySelector("#quiz-submit-btn");

const result = () => {
  let count = 0;
  quizMCQs.forEach((element) => {
    if (element.answer == element.yourans) {
      count++;
    }
  });

  const displayResult = document.querySelector("#display-result");
  displayResult.classList.add("d-block", "bg-white");

  let userName = document.getElementById("user-name").value;
  const displayUsername = document.querySelector(".result-card .score span");
  displayUsername.innerText = `${userName} your score is`;

  const displayScore = document.querySelector(".result-card .score strong");
  displayScore.textContent = `${count}/30`;
};
quizSubmitBtn.addEventListener("click", result);

setTimeout(() => {
  document.querySelector(".wrapper").style.display = "flex";
}, 10);

const startQuizBtn = document.querySelector("#start-quiz-btn");

startQuizBtn.addEventListener("click", () => {
  document.querySelector(".wrapper").style.display = "none";
  startTimer();
});

function startTimer() {
  let time = 10 * 60;
  let timer = setInterval(() => {
    let min = Math.floor(time / 60);
    let sec = time % 60;

    document.getElementById("total-time").innerText =
      `⏱ ${min}:${sec < 10 ? "0" + sec : sec}`;
    time--;
    if (time < -1) {
      clearInterval(timer);
      alert("⏰ Time Up! Quiz auto submitted");
      result();
    }
  }, 1000);
}

function updateAttemptQus() {
  let attempted = 0;

  quizMCQs.forEach((e) => {
    if (e.yourans) {
      attempted++;
    }
  });
  document.getElementById("qus-attempt").innerText =
    `Attempted: ${attempted} / ${quizMCQs.length}`;
}

updateAttemptQus();

window.addEventListener("keydown", function (e) {
  if (e.ctrlKey && e.key === "r") {
    e.preventDefault();
  }

  if (e.key === "F5") {
    e.preventDefault();
  }
});

window.addEventListener("beforeunload", function (e) {
  e.preventDefault();
  e.returnValue = "";
});