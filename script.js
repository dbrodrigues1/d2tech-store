const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numbers = document.querySelector('.numbers');

let currentIndex = 0;

function updateSlider(index) {
  items.forEach(item => item.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  items[index].classList.add('active');
  dots[index].classList.add('active');

  numbers.textContent = `0${index + 1}`;
}

document.getElementById("next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % items.length;
  updateSlider(currentIndex);
});

document.getElementById("prev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + items.length) % items.length;
  updateSlider(currentIndex);
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentIndex = index;
    updateSlider(index);
  });
});