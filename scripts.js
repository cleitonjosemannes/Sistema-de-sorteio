const inputMin = document.querySelector('.input-min');
const inputMax = document.querySelector('.input-max');
const button = document.querySelector('button');
const result = document.querySelector('.result');

button.addEventListener('click', () => {
    const min = parseInt(inputMin.value);
    const max = parseInt(inputMax.value);

    if (isNaN(min) || isNaN(max)) {
        alert('Por favor, insira números válidos.');
        return;
    }

    if (min > max) {
        alert('O número mínimo deve ser menor ou igual ao número máximo.');
        return;
    }

    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    result.innerHTML = randomNumber;
});

