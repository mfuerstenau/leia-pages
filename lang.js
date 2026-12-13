// Remembers the language a visitor picks with the EN | DE switch, so that the
// automatic choice on the root page (see the inline script in index.html)
// never overrides it.
document.addEventListener("click", function (event) {
  var link = event.target.closest("a[data-lang]");
  if (!link) return;
  try {
    localStorage.setItem("leia-lang", link.getAttribute("data-lang"));
  } catch (e) {
    // storage unavailable (private mode, blocked): the link still works
  }
});
