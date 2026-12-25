// Math Escape - الهروب المستحيل
// جميع الأسئلة والرسوم البيانية موجودة هنا لتسهيل تعديلها لاحقًا.

const rooms = [
  {
    title: "الغرفة الأولى: المنحنى U",
    subtitle: "الباب الأول لا يفتح إلا إذا تعرفتِ على شكل الدالة.",
    category: "الدوال · Quadratic",
    prompt: "انظري إلى الرسم البياني، ما نوع الدالة التي يمثّلها؟",
    graph: "quadratic",
    graphCaption: "لاحظي المنحنى الذي يشبه الحرف U.",
    options: [
      { label: "الدالة الخطية", value: "linear" },
      { label: "الدالة التربيعية", value: "quadratic" },
      { label: "الدالة الجذرية", value: "radical" },
      { label: "الدالة الثابتة", value: "constant" }
    ],
    answer: "quadratic",
    hint: "ابحثي عن منحنى ناعم على شكل U وله نقطة منخفضة في المنتصف.",
    explanation: "صحيح! الدالة التربيعية يظهر رسمها غالبًا على شكل قطع مكافئ، مثل الحرف U."
  },
  {
    title: "الغرفة الثانية: بداية الجذر",
    subtitle: "راقبي كيف يبدأ الرسم ثم يرتفع تدريجيًا.",
    category: "الدوال · Radical",
    prompt: "ما نوع الدالة التي يمثّلها هذا الرسم البياني؟",
    graph: "radical",
    graphCaption: "يبدأ الرسم من نقطة ثم يمتد إلى اليمين.",
    options: [
      { label: "دالة القيمة المطلقة", value: "absolute" },
      { label: "الدالة التربيعية", value: "quadratic" },
      { label: "الدالة الجذرية", value: "radical" },
      { label: "الدالة الثابتة", value: "constant" }
    ],
    answer: "radical",
    hint: "تذكّري شكل y = √x: يبدأ من نقطة، ثم يصعد ويصبح أكثر تسطحًا.",
    explanation: "أحسنتِ! هذا شكل الدالة الجذرية؛ يبدأ من نقطة ويمتد في اتجاه واحد."
  },
  {
    title: "الغرفة الثالثة: الخط المستقيم",
    subtitle: "هذا القفل يحتاج إلى ملاحظة شكل الرسم فقط.",
    category: "الدوال · Linear",
    prompt: "أي نوع من الدوال يمثّله الخط المستقيم في الرسم؟",
    graph: "linear",
    graphCaption: "الرسم خط مستقيم مائل.",
    options: [
      { label: "الدالة الثابتة", value: "constant" },
      { label: "الدالة الجذرية", value: "radical" },
      { label: "الدالة الخطية", value: "linear" },
      { label: "دالة القيمة المطلقة", value: "absolute" }
    ],
    answer: "linear",
    hint: "الدالة الخطية يكون رسمها خطًا مستقيمًا، سواء كان مائلًا أو أفقيًا.",
    explanation: "إجابة صحيحة! الدالة الخطية يكون تمثيلها البياني خطًا مستقيمًا."
  },
  {
    title: "الغرفة الرابعة: الخط الهادئ",
    subtitle: "لا يتغير ارتفاع هذا الرسم مهما تحركنا أفقيًا.",
    category: "الدوال · Constant",
    prompt: "ما نوع الدالة التي يظهرها الخط الأفقي؟",
    graph: "constant",
    graphCaption: "لاحظي أن الخط أفقي ولا يرتفع أو ينخفض.",
    options: [
      { label: "الدالة التربيعية", value: "quadratic" },
      { label: "الدالة الثابتة", value: "constant" },
      { label: "الدالة الخطية", value: "linear" },
      { label: "الدالة الجذرية", value: "radical" }
    ],
    answer: "constant",
    hint: "في الدالة الثابتة تكون قيمة y نفسها مهما تغيّرت x؛ لذلك يظهر خط أفقي.",
    explanation: "ممتاز! هذه دالة ثابتة؛ قيمتها لا تتغير، ولذلك يكون رسمها خطًا أفقيًا."
  },
  {
    title: "الغرفة الخامسة: حرف V",
    subtitle: "بقي آخر لغز في قسم الدوال.",
    category: "الدوال · Absolute Value",
    prompt: "انظري إلى شكل V في الرسم، ما نوع الدالة؟",
    graph: "absolute",
    graphCaption: "للرسم رأس حاد في المنتصف وذراعان مستقيمان.",
    options: [
      { label: "الدالة الخطية", value: "linear" },
      { label: "الدالة التربيعية", value: "quadratic" },
      { label: "دالة القيمة المطلقة", value: "absolute" },
      { label: "الدالة الثابتة", value: "constant" }
    ],
    answer: "absolute",
    hint: "دالة القيمة المطلقة يكون رسمها على شكل حرف V، وليس منحنى U.",
    explanation: "صحيح! دالة القيمة المطلقة يكون رسمها على شكل V وله رأس عند نقطة التقاء الذراعين."
  },
  {
    title: "الغرفة السادسة: سر اللوغاريتم",
    subtitle: "انتقلنا الآن إلى قسم اللوغاريتمات.",
    category: "اللوغاريتمات · Log",
    prompt: "أوجدي قيمة: <span class=\"math-expression\">log<sub>2</sub>(8)</span> = ؟",
    graph: null,
    options: [
      { label: "2", value: "2" },
      { label: "3", value: "3" },
      { label: "4", value: "4" },
      { label: "8", value: "8" }
    ],
    answer: "3",
    hint: "اسألي نفسك: 2 مرفوعة لأي أس تعطينا 8؟ لأن 2 × 2 × 2 = 8.",
    explanation: "رائع! لأن 2³ = 8، إذن log₂(8) = 3."
  },
  {
    title: "الغرفة السابعة: القفل العشري",
    subtitle: "قفل جديد، لكن الفكرة نفسها.",
    category: "اللوغاريتمات · Log",
    prompt: "أوجدي قيمة: <span class=\"math-expression\">log<sub>10</sub>(100)</span> = ؟",
    graph: null,
    options: [
      { label: "1", value: "1" },
      { label: "10", value: "10" },
      { label: "3", value: "3" },
      { label: "2", value: "2" }
    ],
    answer: "2",
    hint: "ما الأس الذي نرفع إليه 10 حتى نحصل على 100؟ تذكّري أن 10² = 100.",
    explanation: "إجابة صحيحة! لأن 10² = 100، إذن log₁₀(100) = 2."
  },
  {
    title: "الغرفة الأخيرة: بوابة الخروج",
    subtitle: "هذا آخر قفل يفصلكِ عن الحرية!",
    category: "اللوغاريتمات · Log",
    prompt: "أوجدي قيمة: <span class=\"math-expression\">log<sub>3</sub>(9)</span> = ؟",
    graph: null,
    options: [
      { label: "1", value: "1" },
      { label: "2", value: "2" },
      { label: "3", value: "3" },
      { label: "9", value: "9" }
    ],
    answer: "2",
    hint: "فكّري: 3 مضروبة في نفسها كم مرة تعطينا 9؟ أي أن 3² = 9.",
    explanation: "ممتاز! لأن 3² = 9، إذن log₃(9) = 2. فتحتِ بوابة الخروج!"
  }
];

const graphPaths = {
  quadratic: "M 70 42 Q 180 360 290 42",
  radical: "M 180 200 C 205 126 255 78 320 55",
  linear: "M 65 214 L 300 42",
  constant: "M 65 118 L 300 118",
  absolute: "M 70 42 L 180 200 L 290 42"
};

const optionLetters = ["أ", "ب", "ج", "د"];

const elements = {
  startScreen: document.getElementById("startScreen"),
  gameScreen: document.getElementById("gameScreen"),
  winScreen: document.getElementById("winScreen"),
  startButton: document.getElementById("startButton"),
  restartButton: document.getElementById("restartButton"),
  roomCounter: document.getElementById("roomCounter"),
  scoreValue: document.getElementById("scoreValue"),
  timerValue: document.getElementById("timerValue"),
  roomsValue: document.getElementById("roomsValue"),
  progressText: document.getElementById("progressText"),
  progressTrack: document.getElementById("progressTrack"),
  progressBar: document.getElementById("progressBar"),
  roomCategory: document.getElementById("roomCategory"),
  roomTitle: document.getElementById("roomTitle"),
  roomSubtitle: document.getElementById("roomSubtitle"),
  doorStatus: document.getElementById("doorStatus"),
  doorIcon: document.getElementById("doorIcon"),
  doorLabel: document.getElementById("doorLabel"),
  puzzleGrid: document.getElementById("puzzleGrid"),
  graphPanel: document.getElementById("graphPanel"),
  graphContainer: document.getElementById("graphContainer"),
  graphCaption: document.getElementById("graphCaption"),
  questionText: document.getElementById("questionText"),
  answerOptions: document.getElementById("answerOptions"),
  feedback: document.getElementById("feedback"),
  hintButton: document.getElementById("hintButton"),
  hintText: document.getElementById("hintText"),
  nextButton: document.getElementById("nextButton"),
  finalScore: document.getElementById("finalScore"),
  finalTime: document.getElementById("finalTime"),
  finalRooms: document.getElementById("finalRooms")
};

let currentRoomIndex = 0;
let score = 0;
let elapsedSeconds = 0;
let timerInterval = null;
let roomAnswered = false;

function showScreen(screenToShow) {
  [elements.startScreen, elements.gameScreen, elements.winScreen].forEach((screen) => {
    screen.classList.remove("active");
  });
  screenToShow.classList.add("active");
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateTimer() {
  elements.timerValue.textContent = formatTime(elapsedSeconds);
}

function startTimer() {
  stopTimer();
  timerInterval = window.setInterval(() => {
    elapsedSeconds += 1;
    updateTimer();
  }, 1000);
}

function stopTimer() {
  if (timerInterval !== null) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateProgress() {
  const completed = currentRoomIndex + (roomAnswered ? 1 : 0);
  const percentage = Math.round((completed / rooms.length) * 100);

  elements.progressBar.style.width = `${percentage}%`;
  elements.progressText.textContent = `${percentage}%`;
  elements.progressTrack.setAttribute("aria-valuenow", String(percentage));
  elements.roomsValue.textContent = `${completed} / ${rooms.length}`;
}

function createGraph(type) {
  const path = graphPaths[type];
  if (!path) return "";

  return `
    <svg class="graph-svg" viewBox="0 0 360 250" role="img" aria-label="رسم بياني يوضح شكل الدالة">
      <path class="graph-grid"
        d="M40 40 H320 M40 80 H320 M40 120 H320 M40 160 H320 M40 200 H320
           M60 25 V220 M100 25 V220 M140 25 V220 M180 25 V220
           M220 25 V220 M260 25 V220 M300 25 V220" />
      <path class="graph-axis" d="M32 200 H332 M180 225 V18" />
      <path class="graph-axis" d="M326 195 L332 200 L326 205 M175 24 L180 18 L185 24" />
      <text class="graph-label" x="338" y="216">x</text>
      <text class="graph-label" x="191" y="18">y</text>
      <path class="graph-curve" d="${path}" />
    </svg>
  `;
}

function renderRoom() {
  const room = rooms[currentRoomIndex];
  roomAnswered = false;

  elements.roomCounter.textContent = `الغرفة ${currentRoomIndex + 1} من ${rooms.length}`;
  elements.roomCategory.textContent = room.category;
  elements.roomTitle.textContent = room.title;
  elements.roomSubtitle.textContent = room.subtitle;
  elements.questionText.innerHTML = room.prompt;

  elements.doorStatus.classList.remove("is-open");
  elements.doorStatus.setAttribute("aria-label", "الباب مغلق");
  elements.doorIcon.textContent = "🚪";
  elements.doorLabel.textContent = "مغلق";

  elements.feedback.className = "feedback";
  elements.feedback.textContent = "اختاري الإجابة التي ترينها صحيحة.";
  elements.hintText.textContent = "";
  elements.hintText.classList.add("hidden");
  elements.hintButton.textContent = "💡 أحتاج إلى تلميح";
  elements.hintButton.disabled = false;
  elements.nextButton.classList.add("hidden");

  if (room.graph) {
    elements.puzzleGrid.classList.remove("no-graph");
    elements.graphPanel.classList.remove("hidden");
    elements.graphContainer.innerHTML = createGraph(room.graph);
    elements.graphCaption.textContent = room.graphCaption;
  } else {
    elements.puzzleGrid.classList.add("no-graph");
    elements.graphPanel.classList.add("hidden");
    elements.graphContainer.innerHTML = "";
  }

  renderOptions(room);
  updateProgress();
}

function renderOptions(room) {
  elements.answerOptions.innerHTML = "";

  room.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.dataset.value = option.value;
    button.setAttribute("aria-label", `الخيار ${optionLetters[index]}: ${option.label}`);

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = optionLetters[index];

    const label = document.createElement("span");
    label.className = "option-label";
    label.textContent = option.label;

    const mark = document.createElement("span");
    mark.className = "option-mark";
    mark.textContent = "○";
    mark.setAttribute("aria-hidden", "true");

    button.append(letter, label, mark);
    button.addEventListener("click", () => chooseAnswer(option.value, button));
    elements.answerOptions.appendChild(button);
  });
}

function chooseAnswer(selectedValue, selectedButton) {
  if (roomAnswered) return;

  const room = rooms[currentRoomIndex];
  const mark = selectedButton.querySelector(".option-mark");

  if (selectedValue === room.answer) {
    roomAnswered = true;
    score += 10;
    elements.scoreValue.textContent = String(score);

    selectedButton.classList.add("is-correct");
    selectedButton.disabled = true;
    mark.textContent = "✓";

    elements.answerOptions.querySelectorAll("button").forEach((button) => {
      button.disabled = true;
    });

    elements.feedback.className = "feedback success";
    elements.feedback.textContent = `إجابة صحيحة! ${room.explanation}`;

    elements.doorStatus.classList.add("is-open");
    elements.doorStatus.setAttribute("aria-label", "الباب مفتوح");
    elements.doorIcon.textContent = "🚪✨";
    elements.doorLabel.textContent = "مفتوح";

    elements.hintButton.disabled = true;
    elements.nextButton.textContent =
      currentRoomIndex === rooms.length - 1
        ? "عبور بوابة الخروج 🏆"
        : "الغرفة التالية ←";
    elements.nextButton.classList.remove("hidden");

    updateProgress();
  } else {
    selectedButton.classList.add("is-wrong");
    selectedButton.disabled = true;
    mark.textContent = "×";
    elements.feedback.className = "feedback error";
    elements.feedback.textContent = "ليست الإجابة الصحيحة. حاولي مرة أخرى، أو استخدمي التلميح 💡";
  }
}

function toggleHint() {
  if (roomAnswered) return;

  const room = rooms[currentRoomIndex];
  const isHidden = elements.hintText.classList.contains("hidden");

  if (isHidden) {
    elements.hintText.textContent = room.hint;
    elements.hintText.classList.remove("hidden");
    elements.hintButton.textContent = "إخفاء التلميح";
  } else {
    elements.hintText.classList.add("hidden");
    elements.hintButton.textContent = "💡 أحتاج إلى تلميح";
  }
}

function startGame() {
  currentRoomIndex = 0;
  score = 0;
  elapsedSeconds = 0;

  elements.scoreValue.textContent = "0";
  updateTimer();
  showScreen(elements.gameScreen);
  renderRoom();
  startTimer();
}

function goToNextRoom() {
  if (!roomAnswered) return;

  if (currentRoomIndex === rooms.length - 1) {
    finishGame();
    return;
  }

  currentRoomIndex += 1;
  renderRoom();
}

function finishGame() {
  stopTimer();

  elements.finalScore.textContent = `${score} / ${rooms.length * 10}`;
  elements.finalTime.textContent = formatTime(elapsedSeconds);
  elements.finalRooms.textContent = `${rooms.length} / ${rooms.length}`;

  showScreen(elements.winScreen);
}

elements.startButton.addEventListener("click", startGame);
elements.restartButton.addEventListener("click", startGame);
elements.nextButton.addEventListener("click", goToNextRoom);
elements.hintButton.addEventListener("click", toggleHint);

// يبدأ الموقع من شاشة القصة، ولا يبدأ المؤقت إلا عند الضغط على زر البداية.
updateTimer();
