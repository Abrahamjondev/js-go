// Clone Graph uchun _Node (LeetCode formati: 1-indeksli adjacency list)
export class GraphNode {
  val: number;
  neighbors: GraphNode[];
  constructor(val: number = 0, neighbors: GraphNode[] = []) {
    this.val = val;
    this.neighbors = neighbors;
  }
}

export function buildGraph(adj: number[][]): GraphNode | null {
  if (adj.length === 0) return null;
  const nodes = adj.map((_, i) => new GraphNode(i + 1));
  adj.forEach((ns, i) => {
    nodes[i].neighbors = ns.map((v) => nodes[v - 1]);
  });
  return nodes[0];
}

export function serializeGraph(node: GraphNode | null): number[][] {
  if (!node) return [];
  const seen = new Map<number, GraphNode>();
  const stack = [node];
  while (stack.length) {
    const n = stack.pop()!;
    if (seen.has(n.val)) continue;
    seen.set(n.val, n);
    stack.push(...n.neighbors);
  }
  const out: number[][] = [];
  for (let v = 1; v <= seen.size; v++) out.push(seen.get(v)!.neighbors.map((x) => x.val));
  return out;
}
