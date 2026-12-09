package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", diameterOfBinaryTree(ds.Tree(1, 2, 3, 4, 5)), 3)
	eq("example 2", diameterOfBinaryTree(ds.Tree(1, 2)), 1)
}
