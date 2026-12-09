package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Vals(removeNthFromEnd(ds.List(1, 2, 3, 4, 5), 2)), []int{1, 2, 3, 5})
	eq("example 2", ds.Vals(removeNthFromEnd(ds.List(1), 1)), []int{})
	eq("example 3", ds.Vals(removeNthFromEnd(ds.List(1, 2), 1)), []int{1})
}
