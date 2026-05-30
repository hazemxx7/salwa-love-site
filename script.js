const facebookLoginBtn = document.getElementById("facebookLoginBtn");
const loginScreen = document.getElementById("loginScreen");
const loveScreen = document.getElementById("loveScreen");

facebookLoginBtn.addEventListener("click", function () {
  facebookLoginBtn.disabled = true;
  facebookLoginBtn.innerHTML = `
    <span class="fb-icon">f</span>
    <span>جاري فتح الرسالة...</span>
  `;

  setTimeout(() => {
    loginScreen.classList.add("hidden");
    loveScreen.classList.remove("hidden");
  }, 850);
});


function createClickHeart(x, y) {
  const heart = document.createElement("div");
  heart.className = "click-heart";
  heart.textContent = Math.random() > 0.5 ? "❤" : "💕";
  heart.style.left = x + "px";
  heart.style.top = y + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1200);
}

document.addEventListener("click", function (event) {
  createClickHeart(event.clientX, event.clientY);
});
