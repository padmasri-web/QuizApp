const allQuestions = [
  {q:"2+2?", options:["3","4","5","6"], answer:"4"},
  {q:"5*6?", options:["30","25","20","35"], answer:"30"},
  {q:"10/2?", options:["2","5","10","8"], answer:"5"},
  {q:"Square root of 16?", options:["2","4","6","8"], answer:"4"},
  {q:"7+8?", options:["14","15","16","17"], answer:"15"},

  {q:"Capital of India?", options:["Delhi","Mumbai","Chennai","Kolkata"], answer:"Delhi"},
  {q:"Capital of USA?", options:["New York","Washington DC","LA","Chicago"], answer:"Washington DC"},
  {q:"Capital of France?", options:["Berlin","Madrid","Paris","Rome"], answer:"Paris"},
  {q:"Capital of Japan?", options:["Seoul","Tokyo","Beijing","Bangkok"], answer:"Tokyo"},
  {q:"Capital of Germany?", options:["Berlin","Munich","Frankfurt","Hamburg"], answer:"Berlin"},

  {q:"HTML stands for?", options:["Hyper Text Markup Language","High Text Machine Language","Hyper Tool Markup Language","None"], answer:"Hyper Text Markup Language"},
  {q:"CSS is used for?", options:["Styling","Logic","Database","Backend"], answer:"Styling"},
  {q:"JS stands for?", options:["JavaScript","JavaSource","JustScript","None"], answer:"JavaScript"},
  {q:"Which is backend language?", options:["HTML","CSS","Python","Photoshop"], answer:"Python"},
  {q:"Which is database?", options:["MySQL","HTML","CSS","JS"], answer:"MySQL"},

  {q:"Sun rises from?", options:["West","East","North","South"], answer:"East"},
  {q:"Water formula?", options:["H2O","CO2","O2","NaCl"], answer:"H2O"},
  {q:"Human heart chambers?", options:["2","3","4","5"], answer:"4"},
  {q:"Fastest land animal?", options:["Lion","Tiger","Cheetah","Horse"], answer:"Cheetah"},
  {q:"Planet known as Red Planet?", options:["Earth","Mars","Venus","Jupiter"], answer:"Mars"},

  {q:"Who invented gravity law?", options:["Newton","Einstein","Tesla","Edison"], answer:"Newton"},
  {q:"Speed of light?", options:["3x10^8","3x10^6","3x10^5","3x10^7"], answer:"3x10^8"},
  {q:"Unit of force?", options:["Newton","Joule","Watt","Pascal"], answer:"Newton"},
  {q:"Unit of energy?", options:["Watt","Joule","Newton","Volt"], answer:"Joule"},
  {q:"Boiling point of water?", options:["50°C","100°C","150°C","0°C"], answer:"100°C"},

  {q:"Who is PM of India (2024)?", options:["Modi","Rahul Gandhi","Kejriwal","Shah"], answer:"Modi"},
  {q:"Indian currency?", options:["Dollar","Euro","Rupee","Yen"], answer:"Rupee"},
  {q:"National animal of India?", options:["Lion","Tiger","Elephant","Leopard"], answer:"Tiger"},
  {q:"National bird?", options:["Sparrow","Peacock","Crow","Eagle"], answer:"Peacock"},
  {q:"National sport?", options:["Cricket","Hockey","Football","Kabaddi"], answer:"Hockey"},

  {q:"Which app is for reels?", options:["Instagram","Excel","Word","Chrome"], answer:"Instagram"},
  {q:"Video editing app?", options:["Premiere Pro","Paint","Notepad","Excel"], answer:"Premiere Pro"},
  {q:"AI chatbot?", options:["ChatGPT","Google Maps","Spotify","Zoom"], answer:"ChatGPT"},
  {q:"Photo editing app?", options:["Photoshop","Word","Excel","Chrome"], answer:"Photoshop"},
  {q:"Coding platform?", options:["VS Code","WhatsApp","Instagram","Snapchat"], answer:"VS Code"},

  {q:"Largest ocean?", options:["Atlantic","Indian","Pacific","Arctic"], answer:"Pacific"},
  {q:"Smallest continent?", options:["Asia","Australia","Europe","Africa"], answer:"Australia"},
  {q:"Highest mountain?", options:["K2","Everest","Kilimanjaro","Alps"], answer:"Everest"},
  {q:"Longest river?", options:["Amazon","Nile","Ganga","Yangtze"], answer:"Nile"},
  {q:"Desert?", options:["Sahara","Amazon","Arctic","Himalaya"], answer:"Sahara"},

  {q:"Binary of 2?", options:["10","11","01","00"], answer:"10"},
  {q:"Binary of 5?", options:["101","110","111","100"], answer:"101"},
  {q:"Full form of CPU?", options:["Central Processing Unit","Computer Personal Unit","Central Print Unit","None"], answer:"Central Processing Unit"},
  {q:"RAM stands for?", options:["Random Access Memory","Read Access Memory","Run Access Memory","None"], answer:"Random Access Memory"},
  {q:"Storage device?", options:["Hard Disk","Mouse","Keyboard","Monitor"], answer:"Hard Disk"},

{q:"Largest planet?", options:["Earth","Mars","Jupiter","Saturn"], answer:"Jupiter"},
{q:"Which gas do plants use?", options:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"], answer:"Carbon Dioxide"},
{q:"Who wrote Ramayana?", options:["Valmiki","Tulsidas","Kalidas","Vyas"], answer:"Valmiki"},
{q:"Which is fastest bird?", options:["Eagle","Falcon","Sparrow","Peacock"], answer:"Falcon"},
{q:"Which device is used to click photos?", options:["Camera","Monitor","Keyboard","Mouse"], answer:"Camera"}
];

// RANDOM 10
function getRandomQuestions(arr, num) {
  return [...arr].sort(() => 0.5 - Math.random()).slice(0, num);
}

let questions, currentIndex, score, timer, timeLeft;

// ELEMENTS
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");

// START QUIZ
function startQuiz() {
  questions = getRandomQuestions(allQuestions, 10);
  currentIndex = 0;
  score = 0;
  scoreEl.innerText = "";
  nextBtn.style.display = "inline-block";
  restartBtn.style.display = "none";
  loadQuestion();
}

// LOAD QUESTION
function loadQuestion(){
  clearInterval(timer);
  timeLeft = 10;
  timerEl.innerText = "Time: " + timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = "Time: " + timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      autoNext();
    }
  }, 1000);

  optionsEl.innerHTML = "";
  let q = questions[currentIndex];
  questionEl.innerText = q.q;

  q.options.forEach(option => {
    let btn = document.createElement("button");
    btn.innerText = option;

    btn.onclick = () => {
      clearInterval(timer);

      if(option === q.answer) {
        btn.classList.add("correct");
        score++;
      } else {
        btn.classList.add("wrong");
      }

      Array.from(optionsEl.children).forEach(b => {
        if(b.innerText === q.answer) {
          b.classList.add("correct");
        }
        b.disabled = true;
      });
    };

    optionsEl.appendChild(btn);
  });
}

// NEXT BUTTON
nextBtn.onclick = () => {
  currentIndex++;
  if(currentIndex < questions.length) {
    loadQuestion();
  } else {
    showScore();
  }
};

// AUTO NEXT WHEN TIME UP
function autoNext() {
  Array.from(optionsEl.children).forEach(b => {
    if(b.innerText === questions[currentIndex].answer) {
      b.classList.add("correct");
    }
    b.disabled = true;
  });
}

// FINAL SCORE
function showScore() {
  clearInterval(timer);
  questionEl.innerText = "Quiz Finished 🎉";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
  restartBtn.style.display = "inline-block";
  scoreEl.innerText = "You got " + score + " out of 10 correct ✅";
  timerEl.innerText = "";
}

// RESTART
restartBtn.onclick = () => {
  startQuiz();
};

// INIT
startQuiz();

