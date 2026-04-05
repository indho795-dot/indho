document.addEventListener("DOMContentLoaded", () => {
  let target;
  let attemts;
  let maxAttemts = 5;

  const guessinput = document.getElementById("guesinput");
  const submitg = document.getElementById("submitg");
  const newgame = document.getElementById("newgame");
  const feedback = document.getElementById("feedback");
  const attemtsdisplay = document.getElementById("attemts");

  function initgame() {
    target = Math.floor(Math.random() * 100) + 1;
    attemts = "";
    attemtsdisplay.textContent = `attemts:${attemts}`;
    feedback.textContent = "";
    guessinput.value = "";
  }

  function check() {
    const userGues = parseInt(guessinput.value);
    if (isNaN(userGues) || userGues < 1 || userGues > 100) {
      feedback.textContent = `pleas inter num b/w 1 to 100`;
      return
    }
    attemts++;
    attemtsdisplay.textContent = `attemts:${attemts}`;
    if (userGues === target) {
      feedback.textContent = `🎉conguratualsion u aased in :${attemts} attemts`;
      feedback.style.color = "#2ecc71";
      submitg.Disabled = true;
    } else if (attemts >= maxAttemts) {
      feedback.textContent = `game over the number was ${target}`;
      feedback.style.color = "#eb0a0aff";
    } else {
      const hint = userGues < target ? "too low" : "too high";
      feedback.textContent = `${hint} try again`;
      feedback.style.color = "#f8c10fff";
    }
    guessinput.value=''
  }
  submitg.addEventListener("click",check)
  newgame.addEventListener("click",initgame)
});
