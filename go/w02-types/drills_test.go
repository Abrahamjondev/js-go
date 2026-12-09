package types

import (
	"errors"
	"fmt"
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
	a, b := 1, 2
	Swap(&a, &b)
	eq(t, "Swap", []int{a, b}, []int{2, 1})
	c := NewCounter()
	c.Inc()
	c2 := c
	c2.Inc()
	eq(t, "Counter (pointer ulashiladi)", c.Inc(), 3)
}

func TestD2(t *testing.T) {
	// Circle va Square yozilgach, quyidagi izohni oching:
	// got := TotalArea([]Shape{Circle{R: 1}, Square{A: 2}})
	// if got < 7.14 || got > 7.15 { t.Errorf("TotalArea = %v", got) }
	eq(t, "TotalArea(nil)", TotalArea(nil), 0.0)
	eq(t, "Describe", []string{Describe(5), Describe("hi"), Describe([]int{1, 2, 3}), Describe(nil), Describe(3.5)},
		[]string{"int:5", "string:hi", "slice:len=3", "nil", "unknown"})
}

func TestD3(t *testing.T) {
	users := []User{{1, "Ali"}, {2, "Vali"}}
	u, err := FindUser(users, 2)
	eq(t, "FindUser topildi", []any{u.Name, err}, []any{"Vali", nil})
	_, err = FindUser(users, 9)
	if !errors.Is(err, ErrNotFound) {
		t.Errorf("errors.Is(err, ErrNotFound) = false; err = %v", err)
	} else {
		eq(t, "xato matni", err.Error(), "find user 9: not found")
	}
	err = ValidateAge(200)
	var ve *ValidationError
	if !errors.As(err, &ve) {
		t.Errorf("errors.As ValidationError ishlamadi: %v", err)
	} else {
		eq(t, "ValidationError", []string{ve.Field, err.Error()}, []string{"age", "invalid age"})
	}
	if err := ValidateAge(30); err != nil {
		t.Errorf("ValidateAge(30) nil bo'lishi kerak, got %#v (nil-interface tuzog'i?)", err)
	}
}

func TestD4(t *testing.T) {
	eq(t, "Map", Map([]int{1, 2, 3}, func(x int) string { return fmt.Sprint(x * 2) }), []string{"2", "4", "6"})
	eq(t, "Filter", Filter([]int{1, 2, 3, 4}, func(x int) bool { return x%2 == 0 }), []int{2, 4})
	eq(t, "Reduce", Reduce([]string{"a", "b", "c"}, "", func(acc, s string) string { return acc + s }), "abc")
	m, ok := Max([]float64{1.5, 9.2, 3})
	_, okEmpty := Max([]int{})
	eq(t, "Max", []any{m, ok, okEmpty}, []any{9.2, true, false})
	var s Stack[string]
	s.Push("a")
	s.Push("b")
	v, ok := s.Pop()
	eq(t, "Stack[T]", []any{v, ok, s.Len()}, []any{"b", true, 1})
}

func TestD5(t *testing.T) {
	p := []Person{{"Zara", 30}, {"Ali", 25}, {"Bek", 30}}
	SortPeople(p)
	eq(t, "SortPeople", p, []Person{{"Bek", 30}, {"Zara", 30}, {"Ali", 25}})
	orig := []int{3, 1, 3, 2, 1}
	eq(t, "UniqueSorted", UniqueSorted(orig), []int{1, 2, 3})
	eq(t, "asl slice o'zgarmadi", orig, []int{3, 1, 3, 2, 1})
	eq(t, "SortedKeys", SortedKeys(map[string]int{"c": 1, "a": 2, "b": 3}), []string{"a", "b", "c"})
}

func TestD6(t *testing.T) {
	eq(t, "KSmallest", KSmallest([]int{7, 2, 9, 1, 5, 3}, 3), []int{1, 2, 3})
	s := NewSet[string]()
	s.Add("go")
	s.Add("go")
	s.Add("js")
	s.Remove("js")
	eq(t, "Set", []any{s.Has("go"), s.Has("js"), s.Len()}, []any{true, false, 1})
	var q Queue[int]
	for i := 1; i <= 3; i++ {
		q.Push(i)
	}
	a, _ := q.Pop()
	q.Push(4)
	b, _ := q.Pop()
	eq(t, "Queue", []int{a, b, q.Len()}, []int{1, 2, 2})
}
