/**
 * Loader component control.
 */
export const Loader = {
    show: () => {
        document.getElementById('global-loader').classList.remove('hidden');
    },
    hide: () => {
        document.getElementById('global-loader').classList.add('hidden');
    }
};
