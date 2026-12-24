const STORAGE_KEY = 'color-clock-settings';

const DEFAULTS = {
    mode: 'full',
    use24Hour: false
};

// Storage can be blocked or hold old data, so fall back to the defaults.
export const loadSettings = () => {
    try {
        const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY)) || {};
        return {
            mode: saved.mode === 'hex' ? 'hex' : DEFAULTS.mode,
            use24Hour: saved.use24Hour === true
        };
    } catch (error) {
        return DEFAULTS;
    }
};

export const saveSettings = (settings) => {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
        // The clock still works, it just won't remember the choices.
    }
};
