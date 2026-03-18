document.addEventListener("DOMContentLoaded", function () {
  /* -------- BURGER MENU -------- */
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");

  if (burger && menu) {
    burger.addEventListener("click", () => {
      menu.classList.toggle("active");
    });

    menu.addEventListener("mouseleave", () => {
      menu.classList.remove("active");
    });
  }

  /* -------- SLIDER (DIN FØRSTE) -------- */
  const slides = document.querySelector(".slides");
  const slide = document.querySelectorAll(".slide");

  const next = document.querySelector(".next");
  const prev = document.querySelector(".prev");

  let index = 0;

  function updateSlider() {
    if (slides) {
      slides.style.transform = `translateX(-${index * 100}%)`;
    }
  }

  if (next && prev && slide.length > 0) {
    next.addEventListener("click", () => {
      if (index < slide.length - 1) {
        index++;
      } else {
        index = 0;
      }
      updateSlider();
    });

    prev.addEventListener("click", () => {
      if (index > 0) {
        index--;
      } else {
        index = slide.length - 1;
      }
      updateSlider();
    });
  }

  /* -------- SLIDER (DIN ANDEN – BEHOLDT) -------- */
  const slides2 = document.querySelector(".slides");
  const slide2 = document.querySelectorAll(".slide");

  const prev2 = document.querySelector(".prev");
  const next2 = document.querySelector(".next");

  let index2 = 0;
  const totalSlides = slide2.length;

  function updateSlider2() {
    if (slides2) {
      slides2.style.transform = "translateX(" + -index2 * 100 + "%)";
    }
  }

  if (next2 && prev2 && totalSlides > 0) {
    next2.addEventListener("click", function () {
      index2++;

      if (index2 >= totalSlides) {
        index2 = 0;
      }

      updateSlider2();
    });

    prev2.addEventListener("click", function () {
      index2--;

      if (index2 < 0) {
        index2 = totalSlides - 1;
      }

      updateSlider2();
    });
  }
});
