const display = document.getElementById('display');

document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;

    if (value === 'C') {
      display.value = '';
    } else if (value === '=') {
      try {
        display.value = Function('"use strict"; return (' + display.value + ')')();
      } catch {
        display.value = 'Error';
      }
    } else {
      display.value += value;
    }
  });
});
