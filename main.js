import { validateGroup } from './validator.js';
import { saveTasks, loadTasks } from './taskStorage.js';
import { renderQuiz } from './quizRenderer.js';
import { questions as initialQuestions } from './questions.js';

const groupInput = document.getElementById('group');
const groupError = document.getElementById('groupError');
const quizForm = document.getElementById('quizForm');
const submitBtn = document.getElementById('submitBtn');
const saveTasksBtn = document.getElementById('saveTasksBtn');
const resultDiv = document.getElementById('result');

let questions = loadTasks() || initialQuestions;

renderQuiz(questions, quizForm);

groupInput.addEventListener('blur', function() {
    if (!validateGroup(groupInput.value)) {
        groupError.textContent = 'Некорректный формат! Пример: ИСП291';
    } else {
        groupError.textContent = '';
    }
});

submitBtn.onclick = function(e) {
    e.preventDefault();
    if (!validateGroup(groupInput.value)) {
        groupError.textContent = 'Пожалуйста, введите корректную группу!';
        return;
    }
    groupError.textContent = '';

    let score = 0;
    let detailedErrors = [];
    questions.forEach((q, i) => {
        const selected = quizForm.querySelector(`input[name="q${i}"]:checked`);
        if (selected) {
            if (parseInt(selected.value,10) === q.correct) {
                score++;
            } else {
                detailedErrors.push(
                    `Вопрос ${i+1}: "${q.question}" - ваш ответ: "${q.options[selected.value]}", правильный: "${q.options[q.correct]}"`
                );
            }
        } else {
            detailedErrors.push(
                `Вопрос ${i+1}: "${q.question}" - не выбран ответ!`
            );
        }
    });
    resultDiv.style.display = 'block';
    resultDiv.innerHTML =
        `Правильных ответов: <b>${score}</b> из ${questions.length}.<br><br>` +
        (detailedErrors.length
          ? `<u>Разбор ошибок:</u><br>${detailedErrors.map(e => `<div>${e}</div>`).join('')}`
          : 'Все ответы верны!');
};

saveTasksBtn.onclick = () => {
    saveTasks(questions);
    alert('Вопросы сохранены в вашем браузере.');
};
