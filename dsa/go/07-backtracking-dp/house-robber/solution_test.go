package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", rob([]int{1, 2, 3, 1}), 4)
	eq("example 2", rob([]int{2, 7, 9, 3, 1}), 12)
}
