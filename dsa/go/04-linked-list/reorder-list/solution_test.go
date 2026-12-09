package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	h := ds.List(1, 2, 3, 4)
	reorderList(h)
	eq("example 1", ds.Vals(h), []int{1, 4, 2, 3})
	h = ds.List(1, 2, 3, 4, 5)
	reorderList(h)
	eq("example 2", ds.Vals(h), []int{1, 5, 2, 4, 3})
}
