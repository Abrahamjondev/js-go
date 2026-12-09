package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", orangesRotting([][]int{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}), 4)
	eq("example 2", orangesRotting([][]int{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}), -1)
	eq("example 3", orangesRotting([][]int{{0, 2}}), 0)
}
