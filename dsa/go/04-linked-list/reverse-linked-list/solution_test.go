package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Vals(reverseList(ds.List(1, 2, 3, 4, 5))), []int{5, 4, 3, 2, 1})
	eq("example 2", ds.Vals(reverseList(ds.List(1, 2))), []int{2, 1})
	eq("empty", ds.Vals(reverseList(nil)), []int{})
}
