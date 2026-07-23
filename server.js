import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import router from './src/routes.js';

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

app.use(router);

app.use((req, res, next) => {
  const err = new Error('That page does not exist.');
  err.status = 404;
  next(err);
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = status === 404 || process.env.NODE_ENV !== 'production'
    ? err.message
    : 'Something went wrong on our end.';
  res.status(status);
  res.render('error', { title: status === 404 ? 'Page Not Found' : 'Server Error', status, message });
});

app.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});
