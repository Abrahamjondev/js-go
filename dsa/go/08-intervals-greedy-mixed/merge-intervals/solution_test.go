package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", merge([][]int{{1, 3}, {2, 6}, {8, 10}, {15, 18}}), [][]int{{1, 6}, {8, 10}, {15, 18}})
	eq("example 2", merge([][]int{{1, 4}, {4, 5}}), [][]int{{1, 5}})
	eq("unsorted", merge([][]int{{4, 7}, {1, 4}}), [][]int{{1, 7}})
}
