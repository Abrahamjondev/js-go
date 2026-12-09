package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Unordered2D(permute([]int{1, 2, 3})), ds.Unordered2D([][]int{{1, 2, 3}, {1, 3, 2}, {2, 1, 3}, {2, 3, 1}, {3, 1, 2}, {3, 2, 1}}))
	eq("example 3", permute([]int{1}), [][]int{{1}})
	eq("count", len(permute([]int{0, 1})), 2)
}
