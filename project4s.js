document.addEventListener("DOMContentLoaded", () => {
  const heigthinput = document.getElementById("heigth");
  const weigthinput = document.getElementById("weigth");
  const calculatebtn = document.getElementById("calculatebtn");
  const resultvalue = document.querySelector(".result-value");
  const BMIBMIcategory = document.getElementById("BMI category");

  function calculate() {
    const heigth = parseFloat(heigthinput.value) / 100;
    const weigth = parseFloat(weigthinput.value);

    if (isNaN(heigth) || isNaN(weigth)) {
      resultvalue.textContent = "";
      BMIBMIcategory.textContent = "pleas inter value";
      BMIBMIcategory.style.color = "#ff6bdb";
      return;
    }
    const bmi = (weigth / (heigth * heigth)).toFixed(1);
    resultvalue.textContent = bmi;

    let category, color;
    if (bmi < 18.5) {
      category = "qofdhuuban";
      color = "#4a90e2";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      category = "dhexdhaxaad";
      color = "#06e62fff";
    } else if (bmi < 25 && bmi <= 29.9) {
      category = "buuran";
      color = "#af402fff";
    } else {
      category = "aadubuuran";
      color = "#d7052fff";
    }
    BMIBMIcategory.textContent = category;
    BMIBMIcategory.style.color = color;
    resultvalue.style.color = color;
  }
  calculatebtn.addEventListener("click",calculate)
});
