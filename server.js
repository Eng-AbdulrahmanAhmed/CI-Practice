const app = require('./app');

const port = 3000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

/**
 * 1. git init
  2. git add .
  3. git commit -m "Initial commit"
  4. git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
  5. git branch -M main
  6. git push -u origin main
 */