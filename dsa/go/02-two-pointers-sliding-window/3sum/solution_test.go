package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Unordered2D(threeSum([]int{-1, 0, 1, 2, -1, -4})), ds.Unordered2D([][]int{{-1, -1, 2}, {-1, 0, 1}}))
	eq("none", len(threeSum([]int{0, 1, 1})), 0)
	eq("zeros", ds.Unordered2D(threeSum([]int{0, 0, 0})), ds.Unordered2D([][]int{{0, 0, 0}}))
}
