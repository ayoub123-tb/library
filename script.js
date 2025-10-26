// script.js
function calculate() {
  const operation = document.getElementById("operation").value;
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  let result = "";

  if (isNaN(num1) || isNaN(num2)) {
    result = "يرجى إدخال رقمين صحيحين.";
  } else {
    switch (operation) {
      case "add":
        result = `النتيجة: ${num1 + num2}`;
        break;
      case "subtract":
        result = `النتيجة: ${num1 - num2}`;
        break;
      case "multiply":
        result = `النتيجة: ${num1 * num2}`;
        break;
      case "divide":
        if (num2 === 0) {
          result = "لا يمكن القسمة على صفر!";
        } else {
          result = `النتيجة: ${num1 / num2}`;
        }
        break;
      default:
        result = "عملية غير معروفة!";
    }
  }

  document.getElementById("result").textContent = result;
}
// script.js
let correctAnswer = 0;

function getRandomNumber(level) {
  switch (level) {
    case "easy":
      return Math.floor(Math.random() * 10) + 1;
    case "medium":
      return Math.floor(Math.random() * 41) + 10; // 10 إلى 50
    case "hard":
      return Math.floor(Math.random() * 51) + 50; // 50 إلى 100
  }
}

function generateQuestion() {
  const level = document.getElementById("difficulty").value;
  const num1 = getRandomNumber(level);
  const num2 = getRandomNumber(level);
  const operations = ["+", "-", "*", "/"];
  const operation = operations[Math.floor(Math.random() * operations.length)];

  let questionText = `${num1} ${operation} ${num2}`;
  
  // حساب الإجابة الصحيحة
  switch (operation) {
    case "+":
      correctAnswer = num1 + num2;
      break;
    case "-":
      correctAnswer = num1 - num2;
      break;
    case "*":
      correctAnswer = num1 * num2;
      break;
    case "/":
      // نجعل النتيجة عدد صحيح (اختياري)
      correctAnswer = parseFloat((num1 / num2).toFixed(2));
      break;
  }

  document.getElementById("question").textContent = `ما ناتج: ${questionText} ؟`;
  document.getElementById("feedback").textContent = "";
  document.getElementById("userAnswer").value = "";
}

function checkAnswer() {
  const userAnswer = parseFloat(document.getElementById("userAnswer").value);

  if (isNaN(userAnswer)) {
    document.getElementById("feedback").textContent = "من فضلك أدخل رقمًا صحيحًا.";
    document.getElementById("feedback").style.color = "red";
    return;
  }

  if (Math.abs(userAnswer - correctAnswer) < 0.01) {
    document.getElementById("feedback").textContent = "إجابة صحيحة! ✅";
    document.getElementById("feedback").style.color = "green";
  } else {
    document.getElementById("feedback").textContent = `إجابة خاطئة ❌. الإجابة الصحيحة هي: ${correctAnswer}`;
    document.getElementById("feedback").style.color = "red";
  }
}