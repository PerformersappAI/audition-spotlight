import ReactMarkdown from "react-markdown";
import { Link, useLocation } from "react-router-dom";
import { libraryDocs } from "@/data/libraryDocs";
import { libraryToolLinks } from "@/data/libraryToolLinks";

export default function LibraryDocContent() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const doc = libraryDocs.find((entry) => entry.path === path);

  if (!doc?.content) return null;
  const toolLink = libraryToolLinks[path];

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
        {toolLink && (
          <p className="text-sm text-muted-foreground leading-relaxed pt-4">
            {toolLink.map((part, i) =>
              typeof part === "string" ? (
                part
              ) : (
                <Link key={i} to={part.to} className="text-foreground underline underline-offset-4">
                  {part.label}
                </Link>
              ),
            )}
          </p>
        )}
      </div>
    </section>
  );
}
