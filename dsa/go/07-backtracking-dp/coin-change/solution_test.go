package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", coinChange([]int{1, 2, 5}, 11), 3)
	eq("example 2", coinChange([]int{2}, 3), -1)
	eq("example 3", coinChange([]int{1}, 0), 0)
}
