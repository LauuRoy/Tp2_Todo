// src/utils/formatDate.js
/**
* Formate une date en chaîne lisible en français
* @param {string} dateString - Date au format YYYY-MM-DD
* @returns {string} Date formatée
*/
export function formatDate(dateString) {
    if (!dateString) return '';
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };
    return new Date(dateString + 'T00:00:00').toLocaleDateString('fr-FR', options);
}