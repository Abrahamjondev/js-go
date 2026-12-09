package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", lastStoneWeight([]int{2, 7, 4, 1, 8, 1}), 1)
	eq("example 2", lastStoneWeight([]int{1}), 1)
}
