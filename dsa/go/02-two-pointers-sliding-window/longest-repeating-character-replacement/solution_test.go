package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", characterReplacement("ABAB", 2), 4)
	eq("example 2", characterReplacement("AABABBA", 1), 4)
}
