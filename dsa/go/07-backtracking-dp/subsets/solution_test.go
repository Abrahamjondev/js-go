package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Unordered2D(subsets([]int{1, 2, 3})), ds.Unordered2D([][]int{{}, {1}, {2}, {1, 2}, {3}, {1, 3}, {2, 3}, {1, 2, 3}}))
	eq("example 2", ds.Unordered2D(subsets([]int{0})), ds.Unordered2D([][]int{{}, {0}}))
}
