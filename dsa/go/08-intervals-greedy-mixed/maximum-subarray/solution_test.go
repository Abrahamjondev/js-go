package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", maxSubArray([]int{-2, 1, -3, 4, -1, 2, 1, -5, 4}), 6)
	eq("example 2", maxSubArray([]int{1}), 1)
	eq("example 3", maxSubArray([]int{5, 4, -1, 7, 8}), 23)
}
