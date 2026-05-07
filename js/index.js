import { TVMazeAPI } from './api/tvmaze.js';
import { RenderService } from './services/render.js';
import { Loader } from './components/loader.js';
import { Modal, ModalContent } from './components/modal.js';

/**
 * Main Application Logic
 * Demonstrates: Async/Await, Promises, Event Listeners, Error Handling.
 */

const initApp = () => {
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const showsGrid = document.getElementById('shows-grid');
    const closeModalBtn = document.getElementById('close-modal');
    const modalContainer = document.getElementById('modal-container');

    // --- EVENT LISTENERS ---

    // Search Form Submission
    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();

        if (!query) {
            RenderService.renderToast('Por favor, ingresa un nombre de serie.', 'warning');
            return;
        }

        await handleSearch(query);
    });

    // Delegation for dynamic cards
    showsGrid.addEventListener('click', async (e) => {
        const detailBtn = e.target.closest('.view-details-btn') || e.target.closest('.show-card');
        if (detailBtn) {
            const id = detailBtn.dataset.id;
            await handleShowDetails(id);
        }
    });

    // Modal Close
    closeModalBtn.addEventListener('click', () => Modal.close());
    
    // Close modal on clicking outside content
    modalContainer.addEventListener('click', (e) => {
        if (e.target === modalContainer) Modal.close();
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') Modal.close();
    });

    // Initial load (Optional: show some trending or default shows)
    handleInitialLoad();
};

/**
 * Handles the search logic using async/await and try/catch.
 */
async function handleSearch(query) {
    Loader.show();
    
    try {
        // Demonstrate Promise usage with .then/catch (Alternative to await)
        // TVMazeAPI.searchShows(query).then(results => ...).catch(...)
        
        const results = await TVMazeAPI.searchShows(query);
        RenderService.renderShows(results);
        
    } catch (error) {
        RenderService.renderError(error.message);
        RenderService.renderToast('Error al buscar series', 'error');
    } finally {
        Loader.hide();
    }
}

/**
 * Handles fetching full show details using Promise.all
 */
async function handleShowDetails(id) {
    Loader.show();

    try {
        // Parallel requests using Promise.all inside TVMazeAPI.getFullShowData
        const data = await TVMazeAPI.getFullShowData(id);
        
        // Generate and Open Modal
        const contentHTML = ModalContent(data);
        Modal.open(contentHTML);

    } catch (error) {
        RenderService.renderToast('No se pudieron cargar los detalles de la serie.', 'error');
        console.error('Details Error:', error);
    } finally {
        Loader.hide();
    }
}

/**
 * Demonstrates Promise.allSettled by fetching a few default shows.
 */
async function handleInitialLoad() {
    Loader.show();
    const defaultIds = [169, 82, 431, 216]; // Breaking Bad, Game of Thrones, Friends, Rick and Morty
    
    try {
        // Using Promise.allSettled to ensure we get whatever is available
        const shows = await TVMazeAPI.getMultipleShows(defaultIds);
        
        // Wrap in search result format for reuse
        const formattedResults = shows.map(show => ({ show }));
        RenderService.renderShows(formattedResults);
        
    } catch (error) {
        console.error('Initial load failed:', error);
    } finally {
        Loader.hide();
    }
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);
