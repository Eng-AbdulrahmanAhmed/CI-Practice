const app = require('./app');

const port = 3000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

/**
 * Challenge:
1. Install prettier as a dev dependency
2. Set up a prettier config file and add custom rules
3. Create prettier commands in package.json
4. Add the formatter check to the YAML file
 */
