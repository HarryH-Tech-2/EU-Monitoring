// Server entry used at build time to pre-render the page to static HTML,
// so crawlers and AI answer engines that don't run JavaScript see real content.
import { renderToString } from 'react-dom/server'
import App from './App'

export { faqs, SITE_URL, SITE_NAME, X_URL, X_HANDLE, DONATE_URL, directAnswer } from './lib/site'

export function render(): string {
  return renderToString(<App />)
}
