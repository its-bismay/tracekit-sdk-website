// Tiny rehype plugin to preserve fenced code block metadata (e.g. filename="app.py" {2-4})
// so our MDX <pre> component can render filenames and line highlights.
type HastNode = {
  type?: string;
  tagName?: string;
  data?: { meta?: string };
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

export function rehypeCodeMeta() {
  return (tree: HastNode) => {
    const visit = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "code" && node.data?.meta) {
        node.properties ??= {};
        node.properties["data-meta"] = node.data.meta;
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          visit(child);
        }
      }
    };
    visit(tree);
  };
}
