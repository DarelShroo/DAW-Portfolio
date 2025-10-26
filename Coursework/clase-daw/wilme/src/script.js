document.addEventListener('DOMContentLoaded', function () {
  const btn = document.querySelector('.submit-btn');
  const userData = document.querySelector('.user-data');

  userData.addEventListener('input', function () {
    btn.disabled = userData.value.trim().length < 3;

    if (btn.disabled) {
      btn.classList.remove('activeBtn');
      btn.classList.add('disabledBtn');
    } else {
      btn.classList.remove('disabledBtn');
      btn.classList.add('activeBtn');
    }
  });
});
