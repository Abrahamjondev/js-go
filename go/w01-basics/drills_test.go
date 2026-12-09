package basics

import (
	"reflect"
	"testing"
)

func eq(t *testing.T, name string, got, want any) {
	t.Helper()
	if !reflect.DeepEqual(got, want) {
		t.Errorf("%s:\n  got  %#v\n  want %#v", name, got, want)
	}
}

func TestD1(t *testing.T) {
	eq(t, "Abs", []int{Abs(-5), Abs(0), Abs(7)}, []int{5, 0, 7})
	if fb := FizzBuzz(15); len(fb) != 15 {
		t.Errorf("FizzBuzz(15): uzunlik %d, 15 kutilgan", len(fb))
	} else {
		eq(t, "FizzBuzz", fb[10:], []string{"11", "Fizz", "13", "14", "FizzBuzz"})
	}
	eq(t, "FizzBuzz(0)", len(FizzBuzz(0)), 0)
}

func TestD2(t *testing.T) {
	eq(t, "Sum", []int{Sum(), Sum(1, 2, 3), Sum([]int{4, 5}...)}, []int{0, 6, 9})
	q, r, err := DivMod(17, 5)
	eq(t, "DivMod", []any{q, r, err}, []any{3, 2, nil})
	if _, _, err := DivMod(1, 0); err == nil || err.Error() != "division by zero" {
		t.Errorf("DivMod(1,0): xato kutilgan edi, got %v", err)
	}
}

func TestD3(t *testing.T) {
	s := []int{1, 2, 3, 4}
	Reverse(s)
	eq(t, "Reverse", s, []int{4, 3, 2, 1})
	orig := []int{10, 20, 30, 40}
	got := RemoveAt(orig, 1)
	eq(t, "RemoveAt", got, []int{10, 30, 40})
	eq(t, "RemoveAt asl slice buzilmadi", orig, []int{10, 20, 30, 40})
	eq(t, "Chunk", Chunk([]int{1, 2, 3, 4, 5}, 2), [][]int{{1, 2}, {3, 4}, {5}})
}

func TestD4(t *testing.T) {
	eq(t, "WordFreq", WordFreq("Go go  GO rust"), map[string]int{"go": 3, "rust": 1})
	eq(t, "ReverseRunes", ReverseRunes("salom 👋"), "👋 molas")
	eq(t, "IsAnagram", []bool{IsAnagram("listen", "silent"), IsAnagram("ab", "abc"), IsAnagram("aab", "abb")}, []bool{true, false, false})
}

func TestD5(t *testing.T) {
	r := Rect{W: 2, H: 3}
	r.Scale(2)
	eq(t, "Rect", []float64{r.W, r.H, r.Area()}, []float64{4, 6, 24})
	var s IntStack
	s.Push(1)
	s.Push(2)
	v, ok := s.Pop()
	eq(t, "Pop", []any{v, ok, s.Len()}, []any{2, true, 1})
	s.Pop()
	_, ok = s.Pop()
	eq(t, "bo'sh Pop", ok, false)
}

func TestD6(t *testing.T) {
	cases := []struct {
		n    int
		want string
	}{
		{1, "I"},
		{4, "IV"},
		{9, "IX"},
		{58, "LVIII"},
		{1994, "MCMXCIV"},
		// TODO: o'zingizning 3 ta holatingizni qo'shing
	}
	for _, c := range cases {
		if got := ToRoman(c.n); got != c.want {
			t.Errorf("ToRoman(%d) = %q, want %q", c.n, got, c.want)
		}
	}
}
