Reveal.on('ready', function () {
  document.querySelectorAll('pre code.language-mermaid').forEach(function (el) {
    var div = document.createElement('div');
    div.className = 'mermaid';
    div.textContent = el.textContent;
    el.parentElement.replaceWith(div);
  });
  mermaid.run();
});
Reveal.on('slidechanged', function () {
  mermaid.run();
});