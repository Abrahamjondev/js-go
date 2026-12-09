package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", canJump([]int{2, 3, 1, 1, 4}), true)
	eq("example 2", canJump([]int{3, 2, 1, 0, 4}), false)
}
