const files = import.meta.glob('./posts/*.md', { eager: true });
export const posts = Object.values(files).filter(p => p.frontmatter.draft === false);
const seen = new Set();
for (const {frontmatter: {slug}} of posts) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || seen.has(slug)) throw Error('請檢查文章網址代號');
  seen.add(slug);
}
