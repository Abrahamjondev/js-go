package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", majorityElement([]int{3, 2, 3}), 3)
	eq("example 2", majorityElement([]int{2, 2, 1, 1, 1, 2, 2}), 2)
}
