let number = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
  let guess = document.getElementById("guess").value;
  let message = document.getElementById("message");

  if (guess == number) {
    message.innerText = "Correct!";
  } else {
    message.innerText = "Try Again!";
  }
}