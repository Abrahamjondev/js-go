package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", search([]int{4, 5, 6, 7, 0, 1, 2}, 0), 4)
	eq("example 2", search([]int{4, 5, 6, 7, 0, 1, 2}, 3), -1)
	eq("example 3", search([]int{1}, 0), -1)
}
