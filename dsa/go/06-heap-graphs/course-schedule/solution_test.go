package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", canFinish(2, [][]int{{1, 0}}), true)
	eq("example 2", canFinish(2, [][]int{{1, 0}, {0, 1}}), false)
}
