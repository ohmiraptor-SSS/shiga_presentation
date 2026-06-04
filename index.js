function toggleText() {
  const text = document.getElementById("moreText");

  if (text.style.display === "none") {
    text.style.display = "block";
  } else {
    text.style.display = "none";
  }
}

/*スライドショー*/
let current = 0;
const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const totalSlides = images.length;
const dots = document.querySelectorAll(".dots span");

// スライドの幅取得（レスポンシブ対応）
function getSlideWidth() {
  return document.querySelector(".slideshow").clientWidth;
}

// 次へ
function nextSlide() {
  current++;
  const w = getSlideWidth();

  slides.style.transition = "transform 0.4s ease";
  slides.style.transform = `translateX(-${current * w}px)`;

  updateDots();

  // ループ処理
  if (current === totalSlides - 1) {
    setTimeout(() => {
      slides.style.transition = "none";
      current = 0;
      slides.style.transform = `translateX(0px)`;

      updateDots();
    }, 400);
  }
}

// 前へ
function prevSlide() {
  const w = getSlideWidth();

  if (current === 0) {
    current = totalSlides - 1;
    slides.style.transition = "none";
    slides.style.transform = `translateX(-${current * w}px)`;
  }

  setTimeout(() => {
    slides.style.transition = "transform 0.4s ease";
    current--;
    slides.style.transform = `translateX(-${current * w}px)`;

    updateDots();
  }, 10);
}

// ドット更新
function updateDots() {
  dots.forEach(dot => dot.classList.remove("active"));

  const index = current % dots.length;
  dots[index].classList.add("active");
}

// ドットクリック
function goToSlide(n) {
  const w = getSlideWidth();

  current = n;
  slides.style.transition = "transform 0.4s ease";
  slides.style.transform = `translateX(-${current * w}px)`;

  updateDots();
}

/*ヘッダー非表示*/
let lastScroll = 0;

window.addEventListener("scroll", () => {
  let currentScroll = window.scrollY;
  const header = document.querySelector("header");

  if (currentScroll > lastScroll && currentScroll > 50) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastScroll = currentScroll;
});