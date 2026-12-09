package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Vals(mergeTwoLists(ds.List(1, 2, 4), ds.List(1, 3, 4))), []int{1, 1, 2, 3, 4, 4})
	eq("both empty", ds.Vals(mergeTwoLists(nil, nil)), []int{})
	eq("one empty", ds.Vals(mergeTwoLists(nil, ds.List(0))), []int{0})
}
