package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	g := func(rows ...string) [][]byte {
		out := [][]byte{}
		for _, r := range rows {
			out = append(out, []byte(r))
		}
		return out
	}
	eq("example 1", numIslands(g("11110", "11010", "11000", "00000")), 1)
	eq("example 2", numIslands(g("11000", "11000", "00100", "00011")), 3)
}
