(function () {
  var button = document.getElementById('copy');
  button.addEventListener('click', function () {
    var address = document.getElementById('email').textContent;
    function done() { button.textContent = 'Copied'; setTimeout(function () { button.textContent = 'Copy email'; }, 1800); }
    function fallback() {
      var range = document.createRange();
      range.selectNodeContents(document.getElementById('email'));
      var selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Press Cmd+C';
    }
    if (navigator.clipboard) navigator.clipboard.writeText(address).then(done, fallback); else fallback();
  });
})();
