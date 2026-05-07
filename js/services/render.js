import { Card } from '../components/card.js';

/**
 * Service for rendering components to the DOM.
 */
export const RenderService = {
    /**
     * Renders a list of shows to the grid.
     */
    renderShows: (shows) => {
        const grid = document.getElementById('shows-grid');
        const status = document.getElementById('status-container');
        
        if (shows.length === 0) {
            grid.innerHTML = '';
            status.innerHTML = `
                <div class="empty-state">
                    <p>No se encontraron resultados para tu búsqueda.</p>
                </div>
            `;
            return;
        }

        status.innerHTML = `<p class="results-count">Se encontraron ${shows.length} resultados</p>`;
        grid.innerHTML = shows.map(show => Card(show)).join('');
    },

    /**
     * Renders an error message.
     */
    renderError: (message) => {
        const grid = document.getElementById('shows-grid');
        const status = document.getElementById('status-container');
        
        grid.innerHTML = '';
        status.innerHTML = `
            <div class="error-state animate-shake">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="error-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                <h3>¡Ups! Algo salió mal</h3>
                <p>${message}</p>
                <button onclick="location.reload()" class="retry-btn">Reintentar</button>
            </div>
        `;
    },

    /**
     * Renders a toast notification.
     */
    renderToast: (message, type = 'info') => {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type} animate-slide-up`;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('animate-fade-out');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
};
