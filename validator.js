/**
 * Проверяет корректность формата группы.
 * Формат: Три заглавные буквы кириллицы + 3 цифры, например: "ИСП291", "ССА371"
 * @param {string} group
 * @returns {boolean}
 */
export function validateGroup(group) {
    return /^[А-ЯЁ]{3}\d{3}$/u.test(group.trim());
}
