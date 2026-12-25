require('dotenv').config({ path: '.env.local' });
const app = require('./app.js');

// small edit to push to github to test the deployment process
const port = 3000;
app.listen(port, '0.0.0.0', (err) => {
  if (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
  console.log(`Server listening on port ${port}`);
});
