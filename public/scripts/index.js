
  const buttons = document.querySelectorAll('.toggleButton');
  const contents = document.querySelectorAll('.content');

  buttons.forEach((button, index) => {
    const content = contents[index];

    button.addEventListener('click', () => {
      if (content.style.display === 'block') {
        content.style.display = 'none';
        button.textContent = 'Pembahasan';
      } else {
        content.style.display = 'block';
        button.textContent = 'Sembunyikan';
      }
    });
  });