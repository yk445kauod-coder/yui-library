const YUI = {
  setTheme: (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('yui-theme', theme);
  },
  init: () => {
    const savedTheme = localStorage.getItem('yui-theme') || 'light';
    YUI.setTheme(savedTheme);
    console.log('YUI Library Initialized');
  },
  injectUiverse: (elementId, config) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    // تطبيق التعديلات المطلوبة
    if (config.text) el.innerText = config.text;
    if (config.colors) {
      Object.keys(config.colors).forEach(key => {
        el.style.setProperty(`--${key}`, config.colors[key]);
      });
    }
    if (config.style) {
      Object.assign(el.style, config.style);
    }
    console.log(`Uiverse element ${elementId} customized by YUI`);
  }
};

// Auto-init if in browser
if (typeof window !== 'undefined') {
  window.YUI = YUI;
  document.addEventListener('DOMContentLoaded', YUI.init);
}

export default YUI;
