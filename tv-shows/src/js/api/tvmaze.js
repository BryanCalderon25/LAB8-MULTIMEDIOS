import { doRequest } from '../utils/request.js';

const BASE_URL = 'https://api.tvmaze.com';

/**
 * Service to interact with TVMaze API.
 * Demonstrates: URL, URLSearchParams, Async/Await.
 */
export const TVMazeAPI = {
    /**
     * Search for shows by name
     * @param {string} query 
     */
    searchShows: async (query) => {
        const url = new URL(`${BASE_URL}/search/shows`);
        url.searchParams.append('q', query);
        
        return await doRequest(url.toString());
    },

    /**
     * Get details for a single show
     * @param {number|string} id 
     */
    getShowDetails: async (id) => {
        return await doRequest(`${BASE_URL}/shows/${id}`);
    },

    /**
     * Get episodes for a show
     * @param {number|string} id 
     */
    getEpisodes: async (id) => {
        return await doRequest(`${BASE_URL}/shows/${id}/episodes`);
    },

    /**
     * Get seasons for a show
     * @param {number|string} id 
     */
    getSeasons: async (id) => {
        return await doRequest(`${BASE_URL}/shows/${id}/seasons`);
    },

    /**
     * Fetches all data for a show in parallel using Promise.all
     * Demonstrates: Promise.all
     */
    getFullShowData: async (id) => {
        try {
            const [show, seasons, episodes] = await Promise.all([
                TVMazeAPI.getShowDetails(id),
                TVMazeAPI.getSeasons(id),
                TVMazeAPI.getEpisodes(id)
            ]);

            return { show, seasons, episodes };
        } catch (error) {
            console.error('Error fetching parallel data:', error);
            throw error;
        }
    },

    /**
     * Example using Promise.allSettled to fetch multiple shows
     * Demonstrates: Promise.allSettled
     */
    getMultipleShows: async (ids) => {
        const promises = ids.map(id => TVMazeAPI.getShowDetails(id));
        const results = await Promise.allSettled(promises);
        
        return results
            .filter(res => res.status === 'fulfilled')
            .map(res => res.value);
    }
};
