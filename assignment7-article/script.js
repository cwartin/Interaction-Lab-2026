const texts = document.querySelectorAll('.tile > span, .chili > span, .outlined');

texts.forEach(function (text) {
  text.innerHTML = text.innerHTML + '<span class="outline" aria-hidden="true">' + text.innerHTML + '</span>';
});
