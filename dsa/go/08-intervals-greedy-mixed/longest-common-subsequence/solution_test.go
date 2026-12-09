package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", longestCommonSubsequence("abcde", "ace"), 3)
	eq("example 2", longestCommonSubsequence("abc", "abc"), 3)
	eq("example 3", longestCommonSubsequence("abc", "def"), 0)
}
