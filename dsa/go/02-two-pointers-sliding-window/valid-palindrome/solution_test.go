package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", isPalindrome("A man, a plan, a canal: Panama"), true)
	eq("example 2", isPalindrome("race a car"), false)
	eq("space", isPalindrome(" "), true)
}
