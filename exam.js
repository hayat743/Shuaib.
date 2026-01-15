let testKey = localStorage.getItem("currentTest") || "test1";
let user = localStorage.getItem("user") || "Student";

let Q = TESTS[testKey].questions;

let current = Number(localStorage.getItem("currentQ")) || 0;
let answers = JSON.parse(localStorage.getItem("answers")) || {};

let time = JSON.parse(localStorage.getItem("time")) || {
  English: 20*60,
  Reasoning: 25*60
};

userElem.innerText = "Name: " + user;

/* ===== TIMER ===== */
setInterval(()=>{
  let sec = Q[current].section;
  let key = sec==="English" ? "English" : "Reasoning";
  time[key]--;
  localStorage.setItem("time",JSON.stringify(time));

  timer.innerText = format(time[key]);
  clock.innerText = new Date().toLocaleTimeString();

  if(time[key]<=0) autoSwitch();
},1000);

/* ===== AUTO SECTION SWITCH ===== */
function autoSwitch(){
  if(Q[current].section==="English"){
    current = 20;
    save();
    show();
  } else {
    submit();
  }
}

/* ===== SHOW QUESTION ===== */
function show(){
  let q = Q[current];
  section.innerText = `Section: ${q.section} | Q ${current+1}/50`;

  let html = `<h3>${q.q}</h3>`;
  q.options.forEach((op,i)=>{
    let cls="";
    if(answers[current]!=null){
      if(i===q.answer) cls="correct";
      if(i===answers[current] && i!==q.answer) cls="wrong";
    }
    html+=`<div class="option ${cls}" onclick="select(${i})">${op}</div>`;
  });

  questionBox.innerHTML = html;
  renderPalette();
}

/* ===== ANSWER ===== */
function select(i){
  answers[current]=i;
  localStorage.setItem("answers",JSON.stringify(answers));
  show();
}

/* ===== NAV ===== */
function nextQ(){ if(current<49){ current++; save(); show(); } }
function prevQ(){ if(current>0){ current--; save(); show(); } }

function save(){
  localStorage.setItem("currentQ",current);
}

/* ===== PALETTE ===== */
function renderPalette(){
  let html="";
  for(let i=0;i<50;i++){
    let c="pal";
    if(i===current) c+=" current";
    else if(answers[i]!=null) c+=" attempted";
    html+=`<div class="${c}" onclick="jump(${i})">${i+1}</div>`;
  }
  palette.innerHTML=html;
}
function jump(i){
  current=i;
  save();
  show();
}

/* ===== SUBMIT ===== */
function submit(){
  let r=0,w=0;
  let score=0;
  Q.forEach((q,i)=>{
    if(answers[i]==null) return;
    if(answers[i]===q.answer){
      r++; score+=1;
    } else {
      w++; score-=0.25;
    }
  });

  localStorage.setItem("lastResult",JSON.stringify({
    test: TESTS[testKey].name,
    score: score.toFixed(2)
  }));

  localStorage.clear();
  alert(`Exam Over!\nScore: ${score.toFixed(2)}`);
  location.href="index.html";
}

let sectionScore = {English:0,Reasoning:0,Maths:0,GK:0};

Q.forEach((q,i)=>{
  if(answers[i]==null) return;
  if(answers[i]===q.answer){
    sectionScore[q.section]++;
  }
});

let final = {
  name: user,
  test: TESTS[testKey].name,
  score: score.toFixed(2),
  right: r,
  wrong: w,
  na: 50-r-w,
  section: sectionScore
};

localStorage.setItem("finalResult",JSON.stringify(final));

let hist = JSON.parse(localStorage.getItem("history")) || [];
hist.push({
  test: final.test,
  score: final.score,
  date: new Date().toLocaleString()
});
localStorage.setItem("history",JSON.stringify(hist));

location.href="result.html";

/* ===== UTIL ===== */
function format(t){
  let m=Math.floor(t/60),s=t%60;
  return `${m}:${s<10?"0"+s:s}`;
}

show();