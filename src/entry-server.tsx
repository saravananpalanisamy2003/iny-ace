import ReactDOMServer from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, HelmetServerState } from 'react-helmet-async';
import App from './App';

export async function render(url: string) {
  const helmetContext = {} as { helmet?: HelmetServerState };

  const appHtml = ReactDOMServer.renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;

  const headTags = `
    ${helmet?.title.toString() || ''}
    ${helmet?.meta.toString() || ''}
    ${helmet?.link.toString() || ''}
    ${helmet?.script.toString() || ''}
  `.trim();

  return { appHtml, headTags };
}