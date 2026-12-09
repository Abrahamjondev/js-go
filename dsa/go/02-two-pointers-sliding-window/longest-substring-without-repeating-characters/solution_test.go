package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", lengthOfLongestSubstring("abcabcbb"), 3)
	eq("example 2", lengthOfLongestSubstring("bbbbb"), 1)
	eq("example 3", lengthOfLongestSubstring("pwwkew"), 3)
	eq("empty", lengthOfLongestSubstring(""), 0)
}
