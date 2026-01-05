function googleSearch(event) {
  event.preventDefault();

  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  window.location.href =
    "https://www.google.com/search?q=" + encodeURIComponent(query);
}

function feelingLucky() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  window.location.href =
    "https://www.google.com/search?q=" +
    encodeURIComponent(query) +
    "&btnI=1";
}
