package ds

import "testing"

func TestHelpers(t *testing.T) {
	Eq(t, "list", Vals(List(1, 2, 3)), []int{1, 2, 3})
	Eq(t, "cycle", Vals(Cycle([]int{3, 2, 0, -4}, 1))[:6], []int{3, 2, 0, -4, 2, 0})
	Eq(t, "tree", Level(Tree(6, 2, 8, 0, 4, 7, 9, Null, Null, 3, 5)), []int{6, 2, 8, 0, 4, 7, 9, Null, Null, 3, 5})
	Eq(t, "find", Find(Tree(1, 2, 3), 3).Val, 3)
	Eq(t, "graph", Adj(Graph([][]int{{2, 4}, {1, 3}, {2, 4}, {1, 3}})), [][]int{{2, 4}, {1, 3}, {2, 4}, {1, 3}})
	Eq(t, "unordered", Unordered2D([][]int{{2, 1}, {0}}), Unordered2D([][]int{{0}, {1, 2}}))
}
