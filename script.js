document.addEventListener("DOMContentLoaded", function() {
    const counterElement = document.getElementById("counter");
    const startButton = document.getElementById("start");
    const bolumSelect = document.getElementById("bolum");
    const progressRing = document.querySelector('.progress-ring__circle');
    const radius = progressRing.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
  
    progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
    progressRing.style.strokeDashoffset = circumference;
  
    function setProgress(percent) {
      const offset = circumference - percent * circumference;
      progressRing.style.strokeDashoffset = offset;
    }
  
    function startTimer(duration) {
      let time = duration, minutes, seconds;
      interval = setInterval(function () {
        minutes = parseInt(time / 60, 10);
        seconds = parseInt(time % 60, 10);
  
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;
  
        counterElement.textContent = minutes + ":" + seconds;
  
        setProgress((duration - time) / duration);
  
        if (--time < 0) {
          clearInterval(interval);
          counterElement.textContent = "Süre Doldu";
          startButton.disabled = false;
          bolumSelect.disabled = false;
        }
      }, 1000);
    }
  
    startButton.addEventListener("click", function() {
      let duration;
      if (bolumSelect.value === "Sayisal") {
        duration = 80 * 60; // 80 dakika
      } else {
        duration = 75 * 60; // 75 dakika
      }
  
      startButton.disabled = true;
      bolumSelect.disabled = true;
      startTimer(duration);
    });
  });