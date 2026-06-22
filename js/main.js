/* Artways Playways — small vanilla JS: mobile nav + hero line rotation */
(function () {
  // Mobile nav toggle
  var burger = document.querySelector('.hamburger');
  var links = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', function () { links.classList.toggle('open'); });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') links.classList.remove('open');
    });
  }

  // Rotating "Play as if your ___ depended on it" word, if present
  var el = document.getElementById('playWord');
  if (el) {
    var words = ['learning', 'relationships', 'mental health', 'creative capacity'];
    var i = 0;
    setInterval(function () {
      i = (i + 1) % words.length;
      el.style.opacity = 0;
      setTimeout(function () { el.textContent = words[i]; el.style.opacity = 1; }, 350);
    }, 2600);
  }

  // Footer year
  var y = document.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();
})();
