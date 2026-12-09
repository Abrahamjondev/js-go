package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	N := ds.Null
	eq("example 1", levelOrder(ds.Tree(3, 9, 20, N, N, 15, 7)), [][]int{{3}, {9, 20}, {15, 7}})
	eq("example 2", levelOrder(ds.Tree(1)), [][]int{{1}})
	eq("empty", levelOrder(nil), [][]int{})
}
