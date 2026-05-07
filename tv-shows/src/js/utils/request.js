/**
 * Utility to perform HTTP requests using Fetch API with support for timeouts and AbortController.
 * Demonstrates: Fetch API, AbortController, Request, Response, Headers, Promises.
 */

export const doRequest = async (url, options = {}, timeout = 10000) => {
    const controller = new AbortController();
    const { signal } = controller;

    const config = {
        method: 'GET',
        ...options,
        signal,
    };

    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, config);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        console.error("DEBUG - Error en fetch:", error); // Esto aparecerá en F12
        
        if (error.name === 'AbortError') {
            throw new Error('La petición ha excedido el tiempo de espera (Timeout).');
        }
        
        throw new Error('No se pudo conectar con el servidor. Verifica tu conexión a internet.');
    } finally {
        clearTimeout(timeoutId);
    }
};
