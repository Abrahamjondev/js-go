package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Unordered(topKFrequent([]int{1, 1, 1, 2, 2, 3}, 2)), []int{1, 2})
	eq("example 2", topKFrequent([]int{1}, 1), []int{1})
}
