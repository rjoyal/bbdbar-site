import fs from "fs";
import path from "path";
import matter from "gray-matter";
import yaml from "js-yaml";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "content/blog");

// gray-matter's built-in YAML engine calls js-yaml 3's safeLoad, which js-yaml 4
// removed; js-yaml is overridden to v4 in package.json, so supply the parser here.
const matterOptions = {
  engines: { yaml: (s: string) => yaml.load(s) as object },
};

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  contentHtml?: string;
}

const markdownImage = /!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/;
const htmlImage = /<img\b[^>]*>/i;

function attr(tag: string, name: string): string | undefined {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i"));
  return m?.[1];
}

// Thumbnail for a post: an explicit `image` (and optional `imageAlt`) in the
// frontmatter wins; otherwise use the first image in the body, whether it is
// written as markdown or as an <img> tag.
function resolveThumbnail(
  data: Record<string, unknown>,
  content: string
): { image?: string; imageAlt?: string } {
  if (typeof data.image === "string" && data.image) {
    return {
      image: data.image,
      imageAlt: typeof data.imageAlt === "string" ? data.imageAlt : "",
    };
  }
  const md = markdownImage.exec(content);
  const tag = htmlImage.exec(content);
  if (md && (!tag || md.index < tag.index)) {
    return { image: md[2], imageAlt: md[1] };
  }
  if (tag) {
    const src = attr(tag[0], "src");
    if (src) return { image: src, imageAlt: attr(tag[0], "alt") ?? "" };
  }
  return {};
}

export function getAllPosts(): Post[] {
  const fileNames = fs.readdirSync(postsDirectory);
  const posts = fileNames
    .filter((f) => f.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents, matterOptions);
      return {
        slug,
        title: data.title as string,
        date: data.date as string,
        excerpt: data.excerpt as string,
        ...resolveThumbnail(data, content),
      };
    });
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents, matterOptions);
  const processedContent = await remark()
    .use(html, { sanitize: false })
    .process(content);
  const contentHtml = processedContent.toString();
  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    excerpt: data.excerpt as string,
    ...resolveThumbnail(data, content),
    contentHtml,
  };
}
