package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("()", isValid("()"), true)
	eq("()[]{}", isValid("()[]{}"), true)
	eq("(]", isValid("(]"), false)
	eq("([])", isValid("([])"), true)
	eq("((", isValid("(("), false)
}
