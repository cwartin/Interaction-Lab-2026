const texts = document.querySelectorAll('.tile > span, .chili > span, .outlined');

texts.forEach(function (text) {
  text.innerHTML = text.innerHTML + '<span class="outline" aria-hidden="true">' + text.innerHTML + '</span>';
});

// Sticky recipe capsule: light up the star for the part of the recipe you're on
const tabStars = document.querySelectorAll('.tab-track .tab-stars b');
const recipe = document.querySelector('.recipe');

if (tabStars.length && recipe) {
  let current = -1;

  function updateStar() {
    const box = recipe.getBoundingClientRect();
    // how far the middle of the screen has travelled through the recipe (0 to 1)
    const progress = (window.innerHeight / 2 - box.top) / box.height;
    const page = Math.min(tabStars.length - 1, Math.max(0, Math.floor(progress * tabStars.length)));
    if (page === current) return;
    current = page;
    tabStars.forEach(function (star, i) { star.classList.toggle('on', i === page); });
  }

  window.addEventListener('scroll', updateStar, { passive: true });
  window.addEventListener('resize', updateStar);
  updateStar();
}
