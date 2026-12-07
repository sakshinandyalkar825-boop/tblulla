module.exports = function(app) {
  // Redirect root path http://localhost:3000/ to main website on port 8080
  app.get('/', (req, res) => {
    res.redirect('http://localhost:8080/');
  });

  // Redirect any non-admin user routes to main website on port 8080
  app.use((req, res, next) => {
    if (
      !req.path.startsWith('/admin') &&
      !req.path.startsWith('/ws') &&
      !req.path.startsWith('/sockjs-node') &&
      !req.path.startsWith('/__webpack_dev_server__') &&
      !req.path.includes('.hot-update.') &&
      !req.path.includes('.js') &&
      !req.path.includes('.json') &&
      !req.path.includes('.ico')
    ) {
      return res.redirect(`http://localhost:8080${req.originalUrl}`);
    }
    next();
  });
};
