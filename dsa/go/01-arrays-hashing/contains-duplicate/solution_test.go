package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", containsDuplicate([]int{1, 2, 3, 1}), true)
	eq("example 2", containsDuplicate([]int{1, 2, 3, 4}), false)
}
