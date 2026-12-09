package solution

import (
	"testing"

	"jsgo/dsa/go/ds"
)

func TestSolution(t *testing.T) {
	eq := func(name string, got, want any) { t.Helper(); ds.Eq(t, name, got, want) }
	tr := Constructor()
	tr.Insert("apple")
	out := []bool{tr.Search("apple"), tr.Search("app"), tr.StartsWith("app")}
	tr.Insert("app")
	out = append(out, tr.Search("app"))
	eq("example 1", out, []bool{true, false, true, true})
}
