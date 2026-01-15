let res = JSON.parse(localStorage.getItem("finalResult"));
let history = JSON.parse(localStorage.getItem("history")) || [];

if(res){
  rName.innerText = res.name;
  rTest.innerText = res.test;
  rScore.innerText = res.score;
  rPercent.innerText = ((res.score/50)*100).toFixed(2) + "%";

  rRight.innerText = res.right;
  rWrong.innerText = res.wrong;
  rNA.innerText = res.na;

  sEng.innerText = res.section.English;
  sRes.innerText = res.section.Reasoning;
  sMath.innerText = res.section.Maths;
  sGK.innerText = res.section.GK;
}

/* ===== HISTORY ===== */
let htm="";
history.reverse().forEach(h=>{
  htm+=`
   <div class="card">
    <b>${h.test}</b><br>
    Score: ${h.score}<br>
    Date: ${h.date}
   </div>`;
});
historyDiv = document.getElementById("history");
historyDiv.innerHTML = htm || "No previous attempts";

/* ===== HOME ===== */
function goHome(){
  location.href="index.html";
}