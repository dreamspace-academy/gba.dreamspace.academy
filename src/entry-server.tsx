// Build-time render: the HTML that crawlers and link previews see before any JavaScript runs.
import { renderToString } from 'react-dom/server'
import App from './App'

export function render(): string {
  return renderToString(<App />)
}
