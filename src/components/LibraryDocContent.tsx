import ReactMarkdown from "react-markdown";
import { useLocation } from "react-router-dom";
import { libraryDocs } from "@/data/libraryDocs";

export default function LibraryDocContent() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const doc = libraryDocs.find((entry) => entry.path === path);

  if (!doc?.content) return null;

  return (
    <section className="max-w-3xl mx-auto mb-10">
      <div className="space-y-3">
        <ReactMarkdown
          components={{
            h3: ({ node: _node, ...props }) => (
              <h2
                className="text-lg font-semibold text-foreground mt-8 mb-2 first:mt-0"
                {...props}
              />
            ),
            p: ({ node: _node, ...props }) => (
              <p className="text-sm text-muted-foreground leading-relaxed" {...props} />
            ),
          }}
        >
          {doc.content}
        </ReactMarkdown>
      </div>
    </section>
  );
}
