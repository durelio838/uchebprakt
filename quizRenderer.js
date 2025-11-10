/**
 * Рендерит вопросы викторины на страницу в виде формы.
 * @param {Array} questions
 * @param {HTMLElement} parent
 */
export function renderQuiz(questions, parent) {
    parent.innerHTML = '';
    questions.forEach((q, idx) => {
        const div = document.createElement('div');
        div.className = 'question';
        const h3 = document.createElement('h3');
        h3.textContent = `${idx + 1}. ${q.question}`;
        div.appendChild(h3);
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'options';
        q.options.forEach((opt, optIdx) => {
            const label = document.createElement('label');
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `q${idx}`;
            radio.value = optIdx;
            label.appendChild(radio);
            label.appendChild(document.createTextNode(opt));
            optionsDiv.appendChild(label);
        });
        div.appendChild(optionsDiv);
        parent.appendChild(div);
    });
}
