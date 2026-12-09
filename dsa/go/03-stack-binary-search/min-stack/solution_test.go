package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	s := Constructor()
	s.Push(-2)
	s.Push(0)
	s.Push(-3)
	a := s.GetMin()
	s.Pop()
	eq("example 1", []int{a, s.Top(), s.GetMin()}, []int{-3, 0, -2})
}
