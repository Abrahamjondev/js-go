package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Unordered2D(combinationSum([]int{2, 3, 6, 7}, 7)), ds.Unordered2D([][]int{{2, 2, 3}, {7}}))
	eq("example 2", ds.Unordered2D(combinationSum([]int{2, 3, 5}, 8)), ds.Unordered2D([][]int{{2, 2, 2, 2}, {2, 3, 3}, {3, 5}}))
	eq("none", len(combinationSum([]int{2}, 1)), 0)
}
