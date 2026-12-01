
const slides = document.querySelector('.slides');
const chiliButton = document.querySelector('#show-chili');
const sambalButton = document.querySelector('#show-sambal');


chiliButton.onclick = function () {
  slides.scrollTo(0, 0);
};
sambalButton.onclick = function () {
  slides.scrollTo(slides.clientWidth, slides.clientHeight);
};


slides.onscroll = function () {
  const onSambal = slides.scrollTop > slides.clientHeight / 2 || slides.scrollLeft > slides.clientWidth / 2;

  chiliButton.classList.toggle('on', !onSambal);
  sambalButton.classList.toggle('on', onSambal);
  chiliButton.setAttribute('aria-current', !onSambal);
  sambalButton.setAttribute('aria-current', onSambal);
};
