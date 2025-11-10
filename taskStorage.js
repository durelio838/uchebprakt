/**
 * Сохраняет массив вопросов/заданий в localStorage под ключом 'tasks'.
 * @param {Array} tasks
 */
export function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

/**
 * Извлекает вопросы/задания из localStorage.
 * @returns {Array} — если нет данных, вернет null
 */
export function loadTasks() {
    const data = localStorage.getItem('tasks');
    return data ? JSON.parse(data) : null;
}
