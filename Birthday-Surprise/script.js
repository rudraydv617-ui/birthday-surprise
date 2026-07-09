const gifts = document.querySelectorAll(".gift");
const gameMessage = document.getElementById("game-message");
const nextBtnWrap = document.getElementById("next-btn-wrap");

if (gifts.length > 0) {
  const winningGift = Math.floor(Math.random() * gifts.length);
  let gameFinished = false;

  gifts.forEach((gift, index) => {
    gift.addEventListener("click", () => {
      if (gameFinished) return;

      if (index === winningGift) {
        gift.style.background = "#ffd3e5";
        gift.style.transform = "scale(1.08)";

        gameMessage.innerHTML = `
          <strong>Yay 💖</strong><br>
          Reet found the right gift!<br>
          Your next surprise is waiting ✨
        `;
        gameMessage.classList.remove("hidden");
        nextBtnWrap.classList.remove("hidden");

        gameFinished = true;

        gifts.forEach(btn => {
          btn.disabled = true;
          btn.style.cursor = "default";
        });
      } else {
        gift.disabled = true;
        gift.style.opacity = "0.45";
        gift.style.transform = "scale(0.95)";

        gameMessage.innerHTML = `
          Oops 😆<br>
          Not this one... try another gift 🎁
        `;
        gameMessage.classList.remove("hidden");
      }
    });
  });
}