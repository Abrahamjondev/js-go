package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", lengthOfLIS([]int{10, 9, 2, 5, 3, 7, 101, 18}), 4)
	eq("example 2", lengthOfLIS([]int{0, 1, 0, 3, 2, 3}), 4)
	eq("example 3", lengthOfLIS([]int{7, 7, 7, 7, 7, 7, 7}), 1)
}
