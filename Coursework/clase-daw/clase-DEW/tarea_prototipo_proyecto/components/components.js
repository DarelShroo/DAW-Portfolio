window.App = window.App || {};
window.App.components = {
  'header': {
    template: 'header', // Key in App.templates
    scripts: ['components/header.js'],
    styles: ['css/header/header.css', 'css/header/media-queries.css'],
  },
  'footer': {
    template: 'footer', // Key in App.templates
    scripts: [],
    styles: ['css/footer/footer.css'],
  },
};
