import { marked } from "marked";

// Only render trusted Markdown from the site's own data files.
export default function Markdown({ content }) {
  return <div dangerouslySetInnerHTML={{ __html: marked.parse(content || "") }} />;
}
