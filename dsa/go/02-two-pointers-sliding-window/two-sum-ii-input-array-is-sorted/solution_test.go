package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", twoSum([]int{2, 7, 11, 15}, 9), []int{1, 2})
	eq("example 2", twoSum([]int{2, 3, 4}, 6), []int{1, 3})
	eq("example 3", twoSum([]int{-1, 0}, -1), []int{1, 2})
}
