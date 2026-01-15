const TESTS = {
  test1: {
    name: "Mock Test 1",
    questions: []
  }
};

/* ===== ENGLISH 20 ===== */
for(let i=1;i<=20;i++){
  TESTS.test1.questions.push({
    section:"English",
    q:`English Question ${i}`,
    options:["Option A","Option B","Option C","Option D"],
    answer:0
  });
}

/* ===== REASONING 15 ===== */
for(let i=1;i<=15;i++){
  TESTS.test1.questions.push({
    section:"Reasoning",
    q:`Reasoning Question ${i}`,
    options:["A","B","C","D"],
    answer:1
  });
}

/* ===== MATHS 8 ===== */
for(let i=1;i<=8;i++){
  TESTS.test1.questions.push({
    section:"Maths",
    q:`Maths Question ${i}`,
    options:["A","B","C","D"],
    answer:2
  });
}

/* ===== GK 7 ===== */
for(let i=1;i<=7;i++){
  TESTS.test1.questions.push({
    section:"GK",
    q:`GK Question ${i}`,
    options:["A","B","C","D"],
    answer:3
  });
}