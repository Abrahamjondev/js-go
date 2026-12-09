package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	eq("example 1", ds.Unordered2D(groupAnagrams([]string{"eat", "tea", "tan", "ate", "nat", "bat"})), ds.Unordered2D([][]string{{"bat"}, {"nat", "tan"}, {"ate", "eat", "tea"}}))
	eq("empty string", ds.Unordered2D(groupAnagrams([]string{""})), ds.Unordered2D([][]string{{""}}))
}
