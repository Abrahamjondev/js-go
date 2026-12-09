package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", kClosest([][]int{{1, 3}, {-2, 2}}, 1), [][]int{{-2, 2}})
	eq("example 2", ds.Unordered2D(kClosest([][]int{{3, 3}, {5, -1}, {-2, 4}}, 2)), ds.Unordered2D([][]int{{3, 3}, {-2, 4}}))
}
