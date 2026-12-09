package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", hasCycle(ds.Cycle([]int{3, 2, 0, -4}, 1)), true)
	eq("example 2", hasCycle(ds.Cycle([]int{1, 2}, 0)), true)
	eq("no cycle", hasCycle(ds.Cycle([]int{1}, -1)), false)
}
