// Free Senior Benefits Kit — shared behavior
// Credit: Asdale Dynamics, LLC

(function () {
  'use strict';

  // Print current view (keyboard: Ctrl+P / Cmd+P also works)
  var printBtn = document.getElementById('print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  // Mark a row complete: toggle a visual "done" state for filled rows
  var doneButtons = document.querySelectorAll('[data-mark-done]');
  doneButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var row = btn.closest('tr');
      if (row) {
        row.classList.toggle('done');
        btn.textContent = row.classList.contains('done') ? 'Done' : 'Mark done';
      }
    });
  });

  // Convenience: prefill today's date in empty date inputs on focus
  var dateInputs = document.querySelectorAll('input[type="date"]');
  dateInputs.forEach(function (input) {
    if (!input.value) {
      input.addEventListener('focus', function () {
        if (!input.value) {
          var today = new Date();
          var yyyy = today.getFullYear();
          var mm = String(today.getMonth() + 1).padStart(2, '0');
          var dd = String(today.getDate()).padStart(2, '0');
          input.value = yyyy + '-' + mm + '-' + dd;
        }
      });
    }
  });
})();
