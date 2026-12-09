package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	c := Constructor(2)
	out := []int{}
	c.Put(1, 1)
	c.Put(2, 2)
	out = append(out, c.Get(1))
	c.Put(3, 3)
	out = append(out, c.Get(2))
	c.Put(4, 4)
	out = append(out, c.Get(1), c.Get(3), c.Get(4))
	eq("example 1", out, []int{1, -1, -1, 3, 4})
}
