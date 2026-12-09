package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", maxArea([]int{1, 8, 6, 2, 5, 4, 8, 3, 7}), 49)
	eq("example 2", maxArea([]int{1, 1}), 1)
}
