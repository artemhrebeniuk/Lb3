// Увесь код загорнутий в самовикличну функцію, щоб не "засмічувати" глобальний простір імен
(function () {
    let intervalId = null;      // ідентифікатор setInterval
    let rowIndex = 0;           // лічильник рядків з даними

    const intervalInput = document.getElementById('intervalInput');
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const tableBody = document.querySelector('#dataTable tbody');

    // Функція генерації випадкового цілого числа [min, max]
    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Невеликий набір слів для випадкового вибору
    const words = ["alpha", "beta", "gamma", "delta", "omega", "kappa", "sigma", "lambda"];

    // ДОДАЄМО ОДИН НОВИЙ РЯДОК У ТАБЛИЦЮ
    function addRow() {
        rowIndex++;

        const tr = document.createElement('tr');

        // Перший рядок з даними оформлюємо окремим класом
        if (rowIndex === 1) {
            tr.classList.add('first-data-row');
        }

        // Стовпчик з номером
        const tdIndex = document.createElement('td');
        tdIndex.textContent = rowIndex;

        // Випадкове число
        const tdNumber = document.createElement('td');
        tdNumber.textContent = getRandomInt(1, 1000);

        // Випадкове слово
        const tdWord = document.createElement('td');
        tdWord.textContent = words[getRandomInt(0, words.length - 1)];

        // Час генерації
        const tdTime = document.createElement('td');
        const now = new Date();
        tdTime.textContent = now.toLocaleTimeString();

        tr.appendChild(tdIndex);
        tr.appendChild(tdNumber);
        tr.appendChild(tdWord);
        tr.appendChild(tdTime);

        // Додаємо рядок у tbody
        tableBody.appendChild(tr);
    }

    // СТАРТ генерації з інтервалом, який ввів користувач
    function startGeneration() {
        const intervalValue = Number(intervalInput.value);

        if (!intervalValue || intervalValue <= 0) {
            alert('Введіть додатнє число мілісекунд, наприклад 1000.');
            return;
        }

        // Якщо вже запущено – повторно не запускаємо
        if (intervalId !== null) {
            return;
        }

        // Запускаємо періодичне додавання рядків
        intervalId = setInterval(addRow, intervalValue);

        // Перемикаємо стан кнопок
        startBtn.disabled = true;
        intervalInput.disabled = true;
        stopBtn.disabled = false;
    }

    // ЗУПИНКА генерації даних
    function stopGeneration() {
        if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
        }

        startBtn.disabled = false;
        intervalInput.disabled = false;
        stopBtn.disabled = true;
    }

    // Обробники подій
    startBtn.addEventListener('click', startGeneration);
    stopBtn.addEventListener('click', stopGeneration);
})();
