// Copy button for every code block on the practical pages.
// Only the code text is copied (line numbers are drawn by CSS and are not part of the text).
(function () {
  "use strict";

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    // Fallback for older browsers or when the page is opened as a local file
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy") ? resolve() : reject(new Error("Copy failed"));
      } catch (error) {
        reject(error);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  document.querySelectorAll(".copy-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      var block = button.closest(".codeblock");
      var code = block.querySelector("code");

      copyText(code.textContent).then(function () {
        button.textContent = "Copied!";
        button.classList.add("copied");
      }).catch(function () {
        button.textContent = "Press Ctrl+C";
        var range = document.createRange();
        range.selectNodeContents(code);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }).finally(function () {
        setTimeout(function () {
          button.textContent = "Copy code";
          button.classList.remove("copied");
        }, 2000);
      });
    });
  });
})();
