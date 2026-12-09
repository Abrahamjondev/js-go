package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("n=2", climbStairs(2), 2)
	eq("n=3", climbStairs(3), 3)
	eq("n=5", climbStairs(5), 8)
}
