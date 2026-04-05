document.addEventListener("DOMContentLoaded", () => {
  const heigthinput = document.getElementById("heigth");
  const weigthinput = document.getElementById("weigth");
  const calculatebtn = document.getElementById("calculatebtn");
  const resultvalue = document.querySelector(".result-value");
  const BMIBMIcategory = document.getElementById("BMI category");

  function calculate() {
    const heigth = parseFloat(heigthinput.value) / 100; //cm to m
    const weigth = parseFloat(weigthinput.value);

    if (isNaN(heigth) || isNaN(weigth)) {
      resultvalue.textContent = "--";
      BMIBMIcategory.textContent = "pleas enter values";
      BMIBMIcategory.style.color = "#ff6bdb";
      return;
    }
    const bmi = (weigth / (heigth * heigth)).toFixed(1);
    resultvalue.textContent = bmi;

    let category, color;
    if (bmi< 18.5) {
      category = "underweigth";
      color = "#4a90e2";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      category = "normal";
      color = "#2ed573";
    } else if (bmi >= 25 && bmi <= 29) {
      category = "overweigth";
      color = "#d5762eff";
    } else {
      category = "obeas";
      color = "#f80606ff";
    }
    BMIBMIcategory.textContent = category;
    BMIBMIcategory.style.color = color;
    resultvalue.style.color = color;
  }
  calculatebtn.addEventListener("click", calculate);
});
