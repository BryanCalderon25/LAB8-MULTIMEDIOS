import { SeasonList } from './season.js';
import { helpers } from '../utils/helpers.js';

/**
 * Modal content component.
 */
export const ModalContent = (data) => {
    const { show, seasons, episodes } = data;
    
    const imageUrl = show.image?.original || show.image?.medium || 'https://via.placeholder.com/300x450?text=Sin+Imagen';
    const ratingClass = helpers.getRatingClass(show.rating?.average);

    return `
        <div class="modal-grid">
            <div class="modal-sidebar">
                <img src="${imageUrl}" alt="${show.name}" class="modal-poster">
                <div class="modal-badges">
                    <span class="badge ${ratingClass}">Rating: ${show.rating?.average || 'N/A'}</span>
                    <span class="badge">Idioma: ${show.language || 'N/A'}</span>
                </div>
            </div>
            <div class="modal-main">
                <h2 class="modal-title">${show.name}</h2>
                <div class="modal-meta">
                    <span class="premiered">${helpers.getYear(show.premiered)}</span>
                    <span class="separator">|</span>
                    <span class="genres">${show.genres.join(', ')}</span>
                </div>
                <div class="modal-summary">
                    <h3>Sinopsis</h3>
                    <div class="summary-text">${show.summary || 'No hay descripción disponible.'}</div>
                </div>
                
                <div class="modal-seasons">
                    <h3>Temporadas y Episodios</h3>
                    <div class="seasons-container">
                        ${SeasonList(seasons, episodes)}
                    </div>
                </div>
            </div>
        </div>
    `;
};

export const Modal = {
    open: (contentHTML) => {
        const container = document.getElementById('modal-container');
        const body = document.getElementById('modal-body');
        body.innerHTML = contentHTML;
        container.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    },
    close: () => {
        const container = document.getElementById('modal-container');
        container.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
};
