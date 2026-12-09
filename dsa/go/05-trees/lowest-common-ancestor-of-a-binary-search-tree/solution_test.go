package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	N := ds.Null
	r := ds.Tree(6, 2, 8, 0, 4, 7, 9, N, N, 3, 5)
	val := func(n *TreeNode) any {
		if n == nil {
			return nil
		}
		return n.Val
	}
	eq("example 1", val(lowestCommonAncestor(r, ds.Find(r, 2), ds.Find(r, 8))), 6)
	eq("example 2", val(lowestCommonAncestor(r, ds.Find(r, 2), ds.Find(r, 4))), 2)
}
