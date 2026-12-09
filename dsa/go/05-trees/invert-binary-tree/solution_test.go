package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Level(invertTree(ds.Tree(4, 2, 7, 1, 3, 6, 9))), []int{4, 7, 2, 9, 6, 3, 1})
	eq("example 2", ds.Level(invertTree(ds.Tree(2, 1, 3))), []int{2, 3, 1})
	eq("empty", ds.Level(invertTree(nil)), []int{})
}
