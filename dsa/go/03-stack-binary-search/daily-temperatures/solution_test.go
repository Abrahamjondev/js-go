package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", dailyTemperatures([]int{73, 74, 75, 71, 69, 72, 76, 73}), []int{1, 1, 4, 2, 1, 1, 0, 0})
	eq("example 2", dailyTemperatures([]int{30, 40, 50, 60}), []int{1, 1, 1, 0})
	eq("example 3", dailyTemperatures([]int{30, 60, 90}), []int{1, 1, 0})
}
