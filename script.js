const display = document.getElementById('display');
const startStopBtn = document.getElementById('startStop');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const laps = document.getElementById('laps');

let startTime = 0;
let elapsedTime = 0;
let intervalId;
let running = false;

function formatTime(ms) {
  const date = new Date(ms);
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');
  const milliseconds = String(date.getUTCMilliseconds()).padStart(3, '0');
  return `${minutes}:${seconds}.${milliseconds}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

function startStop() {
  if (running) {
    clearInterval(intervalId);
    startStopBtn.textContent = 'Start';
  } else {
    startTime = Date.now() - elapsedTime;
    intervalId = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay();
    }, 10);
    startStopBtn.textContent = 'Pause';
  }
  running = !running;
}

function reset() {
  clearInterval(intervalId);
  elapsedTime = 0;
  updateDisplay();
  startStopBtn.textContent = 'Start';
  laps.innerHTML = '';
  running = false;
}

function recordLap() {
  if (!running) return;
  const li = document.createElement('li');
  li.textContent = formatTime(elapsedTime);
  laps.prepend(li);
}

// Event Listeners
startStopBtn.addEventListener('click', startStop);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);
