const input = document.getElementById("guessInput");
const button = document.getElementById("guessBtn");
const message = document.getElementById("message");
const count = document.getElementById("count");
const failed = document.getElementById("failed");

const randomNumber = Math.floor(Math.random() * 20);
let failedCount = 0;
let correctCount = 0;

button.addEventListener("click", function () {
  const taasanToo = Number(input.value);

  if (taasanToo === randomNumber) {
    correctCount = correctCount + 1;
    message.innerHTML = "Correct!";
    count.innerHTML = correctCount;
  } else if (taasanToo < randomNumber) {
    failedCount = failedCount + 1;
    message.innerHTML = "Too low!";
    failed.innerHTML = failedCount;
  } else if (taasanToo > randomNumber) {
    failedCount = failedCount + 1;
    message.innerHTML = "Too high!";
    failed.innerHTML = failedCount;
  }
});
