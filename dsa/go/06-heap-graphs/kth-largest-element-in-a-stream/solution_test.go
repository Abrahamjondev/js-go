package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	kl := Constructor(3, []int{4, 5, 8, 2})
	eq("example 1", []int{kl.Add(3), kl.Add(5), kl.Add(10), kl.Add(9), kl.Add(4)}, []int{4, 5, 5, 8, 8})
}
