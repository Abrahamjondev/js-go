package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", search([]int{-1, 0, 3, 5, 9, 12}, 9), 4)
	eq("example 2", search([]int{-1, 0, 3, 5, 9, 12}, 2), -1)
	eq("single", search([]int{5}, 5), 0)
}
