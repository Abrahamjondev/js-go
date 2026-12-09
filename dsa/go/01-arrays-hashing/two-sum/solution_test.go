package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Unordered(twoSum([]int{2, 7, 11, 15}, 9)), []int{0, 1})
	eq("example 2", ds.Unordered(twoSum([]int{3, 2, 4}, 6)), []int{1, 2})
	eq("example 3", ds.Unordered(twoSum([]int{3, 3}, 6)), []int{0, 1})
}
