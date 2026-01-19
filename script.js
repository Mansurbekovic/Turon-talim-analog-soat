function updateClock(){
  const now = new Date();

  const s = now.getSeconds();
  const m = now.getMinutes();
  const h = now.getHours();

  document.getElementById("second").style.transform =
    `rotate(${s * 6}deg)`;

  document.getElementById("minute").style.transform =
    `rotate(${m * 6 + s * 0.1}deg)`;

  document.getElementById("hour").style.transform =
    `rotate(${h * 30 + m * 0.5}deg)`;
}

setInterval(updateClock, 1000);
updateClock();