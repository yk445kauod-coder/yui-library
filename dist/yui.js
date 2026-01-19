/**
 * YUI Library v1.0.0
 * Developed by Yousef Khamis
 */

(function (root, factory) {
    if (typeof define === 'function' && define.amd) {
        define([], factory);
    } else if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.YUI = factory();
    }
}(typeof self !== 'undefined' ? self : this, function () {
    const YUI = {
        version: '1.0.0',
        
        setTheme: function(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('yui-theme', theme);
            console.log(`YUI: Theme set to ${theme}`);
        },

        init: function() {
            const savedTheme = localStorage.getItem('yui-theme') || 'light';
            this.setTheme(savedTheme);
            console.log('YUI Library Initialized');
        },

        injectUiverse: function(elementId, config) {
            const el = document.getElementById(elementId);
            if (!el) {
                console.warn(`YUI: Element with id "${elementId}" not found.`);
                return;
            }
            
            if (config.text) el.innerText = config.text;
            if (config.colors) {
                Object.keys(config.colors).forEach(key => {
                    el.style.setProperty(`--${key}`, config.colors[key]);
                });
            }
            if (config.style) {
                Object.assign(el.style, config.style);
            }
            console.log(`YUI: Uiverse element "${elementId}" customized.`);
        }
    };

    // Auto-init in browser environment
    if (typeof window !== 'undefined') {
        document.addEventListener('DOMContentLoaded', () => YUI.init());
    }

    return YUI;
}));
