package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	N := ds.Null
	eq("example 1", isSameTree(ds.Tree(1, 2, 3), ds.Tree(1, 2, 3)), true)
	eq("example 2", isSameTree(ds.Tree(1, 2), ds.Tree(1, N, 2)), false)
	eq("example 3", isSameTree(ds.Tree(1, 2, 1), ds.Tree(1, 1, 2)), false)
}
