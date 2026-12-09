package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	valid := func(n int, pre [][]int, order []int) bool {
		if len(order) != n {
			return false
		}
		pos := map[int]int{}
		for i, c := range order {
			pos[c] = i
		}
		for _, p := range pre {
			if pos[p[1]] >= pos[p[0]] {
				return false
			}
		}
		return true
	}
	eq("example 1", findOrder(2, [][]int{{1, 0}}), []int{0, 1})
	pre := [][]int{{1, 0}, {2, 0}, {3, 1}, {3, 2}}
	eq("example 2", valid(4, pre, findOrder(4, pre)), true)
	eq("cycle", len(findOrder(2, [][]int{{1, 0}, {0, 1}})), 0)
}
