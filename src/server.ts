import express from 'express';
import { render } from './entry-server';
import fs from 'fs';
import path from 'path';

const app = express();
const templatePath = path.resolve(__dirname, '../dist/client/index.html');
const template = fs.readFileSync(templatePath, 'utf-8');

app.use('/assets', express.static(path.resolve(__dirname, '../dist/client/assets')));
app.use('/src', express.static(path.resolve(__dirname, '../dist/client/src')));

app.get('*', async (req, res) => {
  const { appHtml, headTags } = await render(req.originalUrl);

  const html = template
    .replace('<!--SSR_HEAD-->', headTags)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  res.send(html);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`SSR Server running at http://localhost:${PORT}`);
});