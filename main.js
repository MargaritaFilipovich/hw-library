const keys = ["a", "s", "d", "f", "g", "h", "j", "k", "l", "w"];
let currentKeyIndex = 0;

const keyElement = document.getElementById("key");
const newGameButton = document.getElementById("newGame");

function setNewKey() {
  currentKeyIndex = Math.floor(Math.random() * keys.length);
  keyElement.textContent = keys[currentKeyIndex];
}
function notifySuccess(message) {
  PNotify.success({ text: message, delay: 1000 });
}
function notifyError(message) {
  PNotify.error({ text: message, delay: 1000 });
}
document.addEventListener("keydown", (event) => {
  const pressedKey = event.key.toLowerCase();
  const expectedKey = keys[currentKeyIndex];

  if (pressedKey === expectedKey) {
    notifySuccess("Правильно, натисни наступну клавішу.");
    setNewKey();
  } else {
    notifyError(`Помилка, була клавіша "${expectedKey.toUpperCase()}"`);
  }
});

document.addEventListener("keypress", (event) => {
  event.preventDefault();
});

newGameButton.addEventListener("click", () => {
  setNewKey();
  notifySuccess("Гру розпочато спочатку");
});
setNewKey();