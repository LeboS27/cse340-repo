import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { getAllOrganizations } from './src/models/organizations.js';
import { getAllProjects } from './src/models/projects.js';
import { getAllCategories } from './src/models/categories.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (fs.existsSync(path.join(__dirname, '.env'))) {
  process.loadEnvFile();
}

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

app.get('/organizations', async (req, res) => {
  const organizations = await getAllOrganizations();
  res.render('organizations', { title: 'Organizations', organizations });
});

app.get('/projects', async (req, res) => {
  const projects = await getAllProjects();
  res.render('projects', { title: 'Projects', projects });
});

app.get('/categories', async (req, res) => {
  const categories = await getAllCategories();
  res.render('categories', { title: 'Categories', categories });
});

app.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});
