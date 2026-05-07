import { helpers } from '../utils/helpers.js';

/**
 * Season and Episode component.
 */
export const SeasonList = (seasons, episodes) => {
    const groupedEpisodes = helpers.groupEpisodesBySeason(episodes);
    
    return seasons.map(season => {
        const seasonEpisodes = groupedEpisodes[season.number] || [];
        
        return `
            <div class="season-item">
                <div class="season-header">
                    <h4>Temporada ${season.number}</h4>
                    <span class="episode-count">${seasonEpisodes.length} Episodios</span>
                </div>
                <div class="episode-list-container">
                    <ul class="episode-list">
                        ${seasonEpisodes.map(ep => {
                            const epImage = ep.image?.medium || 'https://via.placeholder.com/150x85?text=No+Img';
                            const epSummary = helpers.sanitizeHTML(ep.summary);
                            
                            return `
                                <li class="episode-item detailed-episode">
                                    <div class="ep-header">
                                        <div class="ep-img-wrapper">
                                            <img src="${epImage}" alt="${ep.name}" loading="lazy">
                                            <span class="ep-tag">S${ep.season}E${ep.number}</span>
                                        </div>
                                        <div class="ep-main-info">
                                            <div class="ep-title-row">
                                                <h5 class="ep-name">${ep.name}</h5>
                                                <span class="ep-rating ${helpers.getRatingClass(ep.rating?.average)}">
                                                    ${ep.rating?.average || '-'}
                                                </span>
                                            </div>
                                            <p class="ep-date">${ep.airdate || 'Sin fecha'}</p>
                                        </div>
                                    </div>
                                    <div class="ep-body">
                                        <p class="ep-summary-text">${helpers.truncate(epSummary, 150)}</p>
                                    </div>
                                </li>
                            `;
                        }).join('')}
                    </ul>
                </div>
            </div>
        `;
    }).join('');
};
