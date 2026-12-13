const form = document.getElementById('feedbackForm');
const resultText = document.getElementById('resultText');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    resultText.textContent = `Дякуємо, ${name}! Вашу заявку прийнято.`;
    form.reset();
});