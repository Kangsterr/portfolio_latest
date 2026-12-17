import type { NextConfig } from "next";

// The PDF extraction project is its own static site (repo: PDF_extraction_using_LLM). It is shown here at
// /projects/pdf-extraction-llm, read from its GitHub Pages copy, so an update there shows up here too.
const PDF_PROJECT = "https://kangsterr.github.io/PDF_extraction_using_LLM";

const nextConfig: NextConfig = {
  // index.html is in the address so the project's relative links (static/..., reports) resolve inside its folder.
  redirects: async () => [
    { source: "/projects/pdf-extraction-llm", destination: "/projects/pdf-extraction-llm/index.html", permanent: false },
  ],
  rewrites: async () => [
    { source: "/projects/pdf-extraction-llm/:path*", destination: `${PDF_PROJECT}/:path*` },
  ],
};

export default nextConfig;
