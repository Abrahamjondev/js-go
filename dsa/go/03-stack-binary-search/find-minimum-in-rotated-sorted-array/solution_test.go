package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", findMin([]int{3, 4, 5, 1, 2}), 1)
	eq("example 2", findMin([]int{4, 5, 6, 7, 0, 1, 2}), 0)
	eq("example 3", findMin([]int{11, 13, 15, 17}), 11)
}
