const journalNumber = 12;
const firstName = 'Єлизавета';

// Завдання 1: Перевірка парності номера у журналі
function checkParity(number) {
    const parityResult = document.getElementById('parityResult');
    const isEven = number % 2 === 0;
    const p = document.createElement('p');
    p.textContent = isEven ? `Номер ${number} - парне число` : `Номер ${number} - непарне число`;
    p.className = isEven ? 'green' : 'red';
    parityResult.appendChild(p);
}

// Завдання 2: Створення пароля
function generatePassword(name, number) {
    const passwordResult = document.getElementById('passwordResult');
    const firstThreeLetters = name.slice(0, 3);
    const password = `${firstThreeLetters}${number * 2}`;
    const div = document.createElement('div');
    div.textContent = `Згенерований пароль: ${password}`;
    passwordResult.appendChild(div);
}

// Завдання 3: Обчислення середнього балу
function calculateAverage() {
    const grade1 = parseFloat(prompt('Введіть першу оцінку:'));
    const grade2 = parseFloat(prompt('Введіть другу оцінку:'));
    const grade3 = parseFloat(prompt('Введіть третю оцінку:'));
    
    if (isNaN(grade1) || isNaN(grade2) || isNaN(grade3)) {
        alert('Будь ласка, введіть коректні числові оцінки');
        return;
    }

    const average = (grade1 + grade2 + grade3) / 3;
    const averageResult = document.getElementById('averageResult');
    averageResult.textContent = `Середній бал: ${average.toFixed(2)}`;
}

// Завдання 4: Введення студентів
function inputStudents() {
    const studentCount = parseInt(prompt('Введіть кількість студентів у групі:'));
    
    if (isNaN(studentCount) || studentCount <= 0) {
        alert('Введіть коректну кількість студентів');
        return;
    }

    const studentsList = document.getElementById('studentsList');
    studentsList.innerHTML = '<h2>Список студентів:</h2>';

    for (let i = 0; i < studentCount; i++) {
        const fullName = prompt(`Введіть прізвище та ім'я студента ${i + 1}:`);
        if (fullName) {
            const p = document.createElement('p');
            p.textContent = fullName;
            studentsList.appendChild(p);
        }
    }
}

// Виклик функцій при завантаженні сторінки
document.addEventListener('DOMContentLoaded', () => {
    checkParity(journalNumber);
    generatePassword(firstName, journalNumber);
    calculateAverage();
    inputStudents();
});