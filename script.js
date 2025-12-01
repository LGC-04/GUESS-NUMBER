'use strict';

// Elementos HTML
let number = Math.trunc(Math.random() * 20) + 1;
const messageEl = document.querySelector('.message');
const numberEl = document.querySelector('.number');
const scoreEl = document.querySelector('.score');
const highScoreEl = document.querySelector('.highscore');
const guessEl = document.querySelector('.guess');
const btnAgain = document.querySelector('.again');
const btnCheck = document.querySelector('.check');
let win = false;
const check = function () {
  if (!win) {
    const guess = guessEl.value;
    const guessNumber = Number(guess);
    guessEl.value = '';
    if (!guess || guessNumber === 0) {
      messageEl.textContent = !guess
        ? 'Please enter a valid number'
        : 'Please enter a number higher than zero';
    } else if (guessNumber !== number) {
      if (score > 0) {
        score--;
        messageEl.textContent =
          guessNumber > number ? 'Number is too high' : 'Number is to low';
        scoreEl.textContent = score;
      }
    } else if (guessNumber === number) {
      messageEl.textContent = 'You guess it right';
      guessEl.value = guessNumber;
      document.querySelector('body').style.backgroundColor = 'rgb(96, 179, 71)';
      numberEl.textContent = number;
      win = true;
      if (highscore < score) {
        highscore = score;
        highScoreEl.textContent = highscore;
      }
    }
  }
};

// Variaveis
let score = 20;
let highscore = 0;

// Check button
btnCheck.addEventListener('click', function () {
  check();
});
// Check with enter
guessEl.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && !e.repeat) {
    check();
  }
  return;
});

// Restart
btnAgain.addEventListener('click', function () {
  score = 20;
  win = false;
  number = Math.trunc(Math.random() * 20) + 1;
  document.querySelector('body').style.backgroundColor = '#222';
  numberEl.textContent = '?';
  messageEl.textContent = 'Start guessing...';
  (guessEl.value = ''), (scoreEl.textContent = '20');
});
