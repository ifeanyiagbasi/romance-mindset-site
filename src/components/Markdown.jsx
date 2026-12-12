import ReactMarkdown from 'react-markdown'
import { Link } from 'react-router'

// Links starting with "/" stay inside the site (no page reload); others open in a new tab.
const components = {
  a: ({ href = '', children }) =>
    href.startsWith('/') ? (
      <Link to={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    ),
}

export default function Markdown({ children }) {
  return (
    <div className="article-body">
      <ReactMarkdown components={components}>{children}</ReactMarkdown>
    </div>
  )
}
