var hrDisplay = document.getElementById("hour");
var minDisplay = document.getElementById("min");
var secDisplay = document.getElementById("sec");
var msDisplay = document.getElementById("msec");

var hr = 0, mn = 0, sc = 0, ms = 0;
var timerInterval = null;

function formatTime(value) {
  return value < 10 ? '0' + value : value;
}

function runTimer() {
  ms += 10;

  if (ms >= 1000) {
    ms = 0;
    sc++;

    if (sc >= 60) {
      sc = 0;
      mn++;

      if (mn >= 60) {
        mn = 0;
        hr++;
      }
    }
  }

  hrDisplay.innerText = formatTime(hr);
  minDisplay.innerText = formatTime(mn);
  secDisplay.innerText = formatTime(sc);
  msDisplay.innerText = ms < 100 ? ms < 10 ? '00'+ms : '0'+ms : ms;
}

function start() {
  const btn = document.getElementById("btn");
  timerInterval = setInterval(runTimer, 10);
  btn.disabled = true;
}

function stop() {
  const btn = document.getElementById("btn");
  clearInterval(timerInterval);
  btn.disabled = false;
}

function reset() {
  hr = mn = sc = ms = 0;

  hrDisplay.innerText = '00';
  minDisplay.innerText = '00';
  secDisplay.innerText = '00';
  msDisplay.innerText = '000';

  stop();
}