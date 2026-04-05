// function update() {
//   const now = new Date();
//   const Hours = now.getHours();
//   const Minutes= String(now.getMinutes()).padStart(2, "0");
//   const Seconds = String(now.getSeconds()).padStart(2, "0");
//   const ampm = Hours >= 12 ? "PM" : "AM";

//   document.querySelector('.hourse-minuts').textContent=`${String((Hours)).padStart(2,'0')}:${Minutes}:${Seconds}`;

//   document.querySelector('.time-ampm').textContent=ampm
//   const date={
//   weekday:'long',
//     year:'numeric',
//     day:'numeric',
//     month:'short',
   
//   }
//   document.querySelector('.date').textContent=now.toLocaleString(undefined,date)
// }
// update();
// setInterval(update,1000)
let count=0;
const num=document.getElementById('number')

num.addEventListener("click", ()=>{
  count +1

 

})







