const YUI = {
  setTheme: (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('yui-theme', theme);
  },
  init: () => {
    const savedTheme = localStorage.getItem('yui-theme') || 'light';
    YUI.setTheme(savedTheme);
    console.log('YUI Library Initialized');
  }
};

// Auto-init if in browser
if (typeof window !== 'undefined') {
  window.YUI = YUI;
  document.addEventListener('DOMContentLoaded', YUI.init);
}

export default YUI;
