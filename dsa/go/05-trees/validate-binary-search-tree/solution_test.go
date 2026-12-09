package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	N := ds.Null
	eq("example 1", isValidBST(ds.Tree(2, 1, 3)), true)
	eq("example 2", isValidBST(ds.Tree(5, 1, 4, N, N, 3, 6)), false)
	eq("trap", isValidBST(ds.Tree(5, 4, 6, N, N, 3, 7)), false)
}
