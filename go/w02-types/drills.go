// Go · 2-hafta · Pointer, interface, error, generics, stdlib, DSA idiomlari
// npm run go w02   |   npm run go w02 D4
package types

import (
	"cmp"
	"errors"
)

// ───────────── D1: pointer'lar ─────────────

func Swap(a, b *int) {
	// TODO
}

type Counter struct{ n int }

// NewCounter pointer qaytaradi. Inc() har chaqiruvda n ni oshiradi va yangi qiymatni qaytaradi.
func NewCounter() *Counter {
	// TODO
	return &Counter{}
}

func (c *Counter) Inc() int {
	// TODO
	return 0
}

// ───────────── D2: interface'lar ─────────────

type Shape interface {
	Area() float64
	Perimeter() float64
}

// TODO: Circle{R float64} va Square{A float64} turlarini e'lon qilib, Shape'ni implement qiling (math.Pi)

// TotalArea barcha shakllar yuzlari yig'indisi.
func TotalArea(shapes []Shape) float64 {
	// TODO
	return 0
}

// Describe type switch: int → "int:5", string → "string:hi", []int → "slice:len=3", nil → "nil", boshqa → "unknown"
func Describe(v any) string {
	// TODO
	return ""
}

// ───────────── D3: xatolar ─────────────

var ErrNotFound = errors.New("not found")

type User struct {
	ID   int
	Name string
}

// FindUser: users ichidan qidiradi. Topilmasa → fmt.Errorf("find user %d: %w", id, ErrNotFound)
func FindUser(users []User, id int) (User, error) {
	// TODO
	return User{}, nil
}

// ValidationError — maxsus xato turi.
type ValidationError struct{ Field string }

func (e *ValidationError) Error() string {
	// TODO: "invalid <field>"
	return ""
}

// ValidateAge: 0..150 tashqarida → &ValidationError{Field: "age"}, aks holda nil.
// ⚠️ Tuzoq: (*ValidationError)(nil) ni error sifatida qaytarmang — bu nil EMAS!
func ValidateAge(age int) error {
	// TODO
	return nil
}

// ───────────── D4: generics ─────────────

func Map[T, U any](s []T, f func(T) U) []U {
	// TODO
	return nil
}

func Filter[T any](s []T, keep func(T) bool) []T {
	// TODO
	return nil
}

func Reduce[T, A any](s []T, init A, f func(A, T) A) A {
	// TODO
	return init
}

// Max: bo'sh bo'lsa (nol qiymat, false).
func Max[T cmp.Ordered](s []T) (T, bool) {
	// TODO
	var zero T
	return zero, false
}

// Stack[T] — generic stack.
type Stack[T any] struct {
	// TODO
}

func (s *Stack[T]) Push(x T) {}

func (s *Stack[T]) Pop() (T, bool) {
	var zero T
	return zero, false
}

func (s *Stack[T]) Len() int { return 0 }

// ───────────── D5: sort, slices, maps paketlari ─────────────

type Person struct {
	Name string
	Age  int
}

// SortPeople: yosh bo'yicha kamayish, teng bo'lsa ism bo'yicha o'sish. slices.SortFunc + cmp.Compare
func SortPeople(p []Person) {
	// TODO
}

// UniqueSorted: slices.Sort + slices.Compact, asl slice'ni o'zgartirmasin (slices.Clone)
func UniqueSorted(nums []int) []int {
	// TODO
	return nil
}

// SortedKeys: map kalitlari saralangan holda (maps.Keys + slices.Sorted)
func SortedKeys(m map[string]int) []string {
	// TODO
	return nil
}

// ───────────── D6: DSA idiomlari ─────────────

// KSmallest: container/heap bilan min-heap (IntHeap turini o'zingiz yozing: Len, Less, Swap, Push, Pop).
func KSmallest(nums []int, k int) []int {
	// TODO
	return nil
}

// Set[T] — map[T]struct{} ustida.
type Set[T comparable] struct {
	// TODO
}

func NewSet[T comparable]() *Set[T] { return &Set[T]{} }
func (s *Set[T]) Add(x T)            {}
func (s *Set[T]) Has(x T) bool       { return false }
func (s *Set[T]) Remove(x T)         {}
func (s *Set[T]) Len() int           { return 0 }

// Queue[T] — slice ustida, Pop O(1) amortized.
type Queue[T any] struct {
	// TODO
}

func (q *Queue[T]) Push(x T) {}
func (q *Queue[T]) Pop() (T, bool) {
	var zero T
	return zero, false
}
func (q *Queue[T]) Len() int { return 0 }
