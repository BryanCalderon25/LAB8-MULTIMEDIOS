/**
 * Helper functions for the application.
 * Demonstrates: Array methods, logic.
 */

export const helpers = {
    /**
     * Returns a CSS class based on the rating value
     * @param {number} rating 
     */
    getRatingClass: (rating) => {
        if (!rating) return 'rating-none';
        const value = Math.round(rating);
        return `rating-${value}`;
    },

    /**
     * Sanitizes HTML strings (TVMaze returns summary with HTML tags)
     * @param {string} html 
     */
    sanitizeHTML: (html) => {
        if (!html) return 'No hay descripción disponible.';
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return doc.body.textContent || "";
    },

    /**
     * Formats a date string to year
     * @param {string} dateStr 
     */
    getYear: (dateStr) => {
        if (!dateStr) return 'N/A';
        return new Date(dateStr).getFullYear();
    },

    /**
     * Group episodes by season using Object.groupBy (Modern JS)
     * @param {Array} episodes 
     */
    groupEpisodesBySeason: (episodes) => {
        if (!Object.groupBy) {
            // Fallback for environments without Object.groupBy
            return episodes.reduce((acc, ep) => {
                const season = ep.season;
                if (!acc[season]) acc[season] = [];
                acc[season].push(ep);
                return acc;
            }, {});
        }
        return Object.groupBy(episodes, ({ season }) => season);
    },

    /**
     * Truncate text with ellipsis
     */
    truncate: (text, limit = 100) => {
        if (!text) return '';
        return text.length > limit ? text.substring(0, limit) + '...' : text;
    }
};
