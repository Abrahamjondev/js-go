package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", longestConsecutive([]int{100, 4, 200, 1, 3, 2}), 4)
	eq("example 2", longestConsecutive([]int{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}), 9)
	eq("empty", longestConsecutive([]int{}), 0)
}
