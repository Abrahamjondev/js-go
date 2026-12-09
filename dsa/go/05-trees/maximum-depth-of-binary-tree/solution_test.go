package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	N := ds.Null
	eq("example 1", maxDepth(ds.Tree(3, 9, 20, N, N, 15, 7)), 3)
	eq("example 2", maxDepth(ds.Tree(1, N, 2)), 2)
	eq("empty", maxDepth(nil), 0)
}
