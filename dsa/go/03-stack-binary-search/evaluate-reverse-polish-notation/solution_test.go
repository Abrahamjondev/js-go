package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", evalRPN([]string{"2", "1", "+", "3", "*"}), 9)
	eq("example 2", evalRPN([]string{"4", "13", "5", "/", "+"}), 6)
	eq("example 3", evalRPN([]string{"10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"}), 22)
}
