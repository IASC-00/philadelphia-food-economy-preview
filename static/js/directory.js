// Progressive enhancement: the full directory renders server-side; this only
// shows/hides server-rendered cards. Works as a plain list with JS disabled.
(function () {
  "use strict";
  var search = document.getElementById("dir-search");
  var filter = document.getElementById("dir-filter");
  var grid = document.getElementById("dir-grid");
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".org-card"));
  var empty = document.querySelector(".dir__empty");

  function apply() {
    var term = (search && search.value ? search.value : "").trim().toLowerCase();
    var cat = filter && filter.value ? filter.value : "";
    var shown = 0;
    cards.forEach(function (card) {
      var matchesText = !term || card.textContent.toLowerCase().indexOf(term) !== -1;
      var matchesCat = !cat || card.getAttribute("data-category") === cat;
      var visible = matchesText && matchesCat;
      card.hidden = !visible;
      if (visible) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
  }

  if (search) search.addEventListener("input", apply);
  if (filter) filter.addEventListener("change", apply);
})();
