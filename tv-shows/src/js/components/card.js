import { helpers } from '../utils/helpers.js';

/**
 * Card component for TV Shows.
 * Demonstrates: Template literals, Destructuring, Optional chaining.
 */
export const Card = (showData) => {
    const { show } = showData;
    const { id, name, image, genres, rating, status, premiered } = show;
    
    const imageUrl = image?.medium || 'https://via.placeholder.com/210x295?text=Sin+Imagen';
    const ratingValue = rating?.average || 'N/A';
    const ratingClass = helpers.getRatingClass(rating?.average);
    const year = premiered ? helpers.getYear(premiered) : 'TBA';

    return `
        <article class="show-card animate-fade-in" data-id="${id}">
            <div class="card-image">
                <img src="${imageUrl}" alt="${name}" loading="lazy">
                <div class="card-overlay">
                    <button class="view-details-btn" data-id="${id}">Ver Detalles</button>
                </div>
                <div class="card-rating ${ratingClass}">
                    <span>${ratingValue}</span>
                </div>
            </div>
            <div class="card-info">
                <h3 class="card-title">${name}</h3>
                <div class="card-meta">
                    <span class="card-year">${year}</span>
                    <span class="card-status status-${status.toLowerCase().replace(' ', '-')}">${status}</span>
                </div>
                <p class="card-genres">${genres.slice(0, 2).join(', ') || 'General'}</p>
            </div>
        </article>
    `;
};
