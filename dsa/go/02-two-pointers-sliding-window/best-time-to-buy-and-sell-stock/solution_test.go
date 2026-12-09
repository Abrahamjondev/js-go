package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", maxProfit([]int{7, 1, 5, 3, 6, 4}), 5)
	eq("example 2", maxProfit([]int{7, 6, 4, 3, 1}), 0)
}
