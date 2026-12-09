package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	g := ds.Graph([][]int{{2, 4}, {1, 3}, {2, 4}, {1, 3}})
	c := cloneGraph(g)
	eq("example 1", ds.Adj(c), [][]int{{2, 4}, {1, 3}, {2, 4}, {1, 3}})
	eq("yangi obyekt", c != nil && c != g, true)
	eq("single", ds.Adj(cloneGraph(ds.Graph([][]int{{}}))), [][]int{{}})
	eq("nil", cloneGraph(nil) == nil, true)
}
