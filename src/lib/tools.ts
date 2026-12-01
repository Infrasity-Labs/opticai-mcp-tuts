/**
 * The 22 GEO tools Optic's MCP server exposes (src/lib/mcp/tools in product-repo).
 * `access`: read = looks at stored data; live = fetches fresh data and saves the result; write = creates something.
 * Tutorial frontmatter `tools:` must only use names from this list.
 */
export type ToolAccess = 'read' | 'live' | 'write';

export interface McpTool {
  name: string;
  why: string;
  access: ToolAccess;
}

export const tools: McpTool[] = [
  { name: 'get_geo_overview', why: "The overview page: headline, key numbers and citation trend.", access: 'read' },
  { name: 'get_geo_dashboard', why: "Citation rate, share of voice, rank and daily trend per cluster.", access: 'read' },
  { name: 'list_geo_clusters', why: "Lists all clusters with their competitors. Good first call.", access: 'read' },
  { name: 'get_cluster_prompt_breakdown', why: "Per-prompt citation rate, share of voice and rank.", access: 'read' },
  { name: 'get_cluster_citation_trends', why: "Citation trend over time, split by engine.", access: 'read' },
  { name: 'get_cluster_content_and_sources', why: "Which content types and platforms get cited.", access: 'read' },
  { name: 'get_geo_prompt_detail', why: "One prompt in depth: stats, why you are losing, suggested fix.", access: 'read' },
  { name: 'get_prompt_content', why: "Which of your pages are mapped to each prompt.", access: 'read' },
  { name: 'get_geo_engines', why: "Coverage by AI engine.", access: 'read' },
  { name: 'get_geo_listicles', why: "Roundup pages that engines cite, and whether you are on them.", access: 'read' },
  { name: 'list_citation_domains', why: "Websites that engines cited in recent checks.", access: 'read' },
  { name: 'list_geo_competitors', why: "Competitors that appear in share-of-voice data.", access: 'read' },
  { name: 'list_geo_recommendations', why: "Prioritized content-gap recommendations.", access: 'read' },
  { name: 'get_pub_ai_overviews', why: "Saved Google AI Overview appearances for your tracked pages.", access: 'read' },
  { name: 'get_page_titles', why: "Tracked publication pages with their cluster and platform.", access: 'read' },
  { name: 'get_cluster_reddit_threads', why: "Reddit threads discussing each prompt in a cluster.", access: 'read' },
  { name: 'get_cluster_reddit_citations', why: "Reddit threads that engines cite. Re-checks Reddit by default.", access: 'live' },
  { name: 'get_geo_audit', why: "The most recent saved audit for a URL.", access: 'read' },
  { name: 'validate_geo_audit', why: "A saved audit reduced to score and checks.", access: 'read' },
  { name: 'run_geo_audit', why: "Audits a URL now.", access: 'live' },
  { name: 'create_geo_cluster', why: "Creates an empty cluster.", access: 'write' },
  { name: 'add_geo_cluster_prompts', why: "Adds prompts to a cluster. Duplicates are skipped.", access: 'write' },
];

export const toolByName = new Map(tools.map((t) => [t.name, t]));

export const accessLabel: Record<ToolAccess, string> = {
  read: 'Read',
  live: 'Live check',
  write: 'Write',
};
