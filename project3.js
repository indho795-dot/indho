document.addEventListener("DOMContentLoaded", () => {
  let target;
  let attemts;
  let maxAttemts =5;

  const guess = document.getElementById("guesinput");
  const submitbtn = document.getElementById("submitg");
  const newgamebtn = document.getElementById("newgame");
  const feedback = document.getElementById("feedback");
  const attemtsdisplay = document.getElementById("attemts");

  function initgame() {
    target = Math.floor(Math.random() * 100) + 1;
    attemts = 0;
    attemtsdisplay.textContent = `Attemts:${attemts}`;
    feedback.textContent = "";
    guess.value = "";
  }
  function checkGuess() {
    const userGues = parseInt(guess.value);
    if (isNaN(userGues) || userGues < 1 || userGues > 100) {
      feedback.textContent = "pleas enter a vaild num b/w 1 to 100!";
      return
    }
    attemts++;
    attemtsdisplay.textContent = `Attemts:${attemts}`;
    if (userGues === target) {
      feedback.textContent = `🎉 correct you guesed it in ${attemts} attemts`;
      feedback.style.color = "#2ecc71";
      submitbtn.Disabled = true;
    } else if (attemts >= maxAttemts) {
      feedback.textContent = `game over! the number was ${target}`;
      feedback.style.color = "#e74c3c";
    }else{
        const hint=userGues<target ? "too low" : "too high"
        feedback.textContent=`${hint} try again`
        feedback.style.color="#f39c12"

    }
    guess.value=''
    
  }

  submitbtn.addEventListener("click",checkGuess)
  newgamebtn.addEventListener("click",initgame)
  initgame()
});
