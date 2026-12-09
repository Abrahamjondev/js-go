package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Vals(addTwoNumbers(ds.List(2, 4, 3), ds.List(5, 6, 4))), []int{7, 0, 8})
	eq("example 2", ds.Vals(addTwoNumbers(ds.List(0), ds.List(0))), []int{0})
	eq("example 3", ds.Vals(addTwoNumbers(ds.List(9, 9, 9, 9, 9, 9, 9), ds.List(9, 9, 9, 9))), []int{8, 9, 9, 9, 0, 0, 0, 1})
}
