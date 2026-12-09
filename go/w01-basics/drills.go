// Go · 1-hafta · Asoslar (AI'siz!)
// Ishga tushirish:  npm run go w01        (hammasi)
//                   npm run go w01 D3     (faqat 3-kun)
// Qoida: https://go.dev/doc va https://pkg.go.dev mumkin, AI — yo'q.
package basics

// ───────────── D1: sintaksis, tiplar, nol qiymatlar ─────────────

// Abs butun sonning modulini qaytaradi.
func Abs(x int) int {
	// TODO
	return 0
}

// FizzBuzz 1..n: 3 ga → "Fizz", 5 ga → "Buzz", ikkalasiga → "FizzBuzz", aks holda son (strconv.Itoa).
func FizzBuzz(n int) []string {
	// TODO
	return nil
}

// ───────────── D2: funksiyalar, ko'p qiymat qaytarish, xato ─────────────

// Sum variadic argumentlar yig'indisi.
func Sum(nums ...int) int {
	// TODO
	return 0
}

// DivMod: b == 0 bo'lsa → error (errors.New("division by zero")).
func DivMod(a, b int) (q, r int, err error) {
	// TODO
	return 0, 0, nil
}

// ───────────── D3: slice'lar (len, cap, append tuzog'i) ─────────────

// Reverse slice'ni JOYIDA aylantiradi.
func Reverse(s []int) {
	// TODO
}

// RemoveAt i-elementni olib tashlaydi, tartib saqlanadi. Asl slice'ni BUZMASIN (yangi slice qaytaring).
func RemoveAt(s []int, i int) []int {
	// TODO
	return nil
}

// Chunk: [1 2 3 4 5], 2 → [[1 2] [3 4] [5]]
func Chunk(s []int, size int) [][]int {
	// TODO
	return nil
}

// ───────────── D4: map, string, rune ─────────────

// WordFreq: kichik harfga o'tkazib, bo'shliqlar bo'yicha (strings.Fields) so'zlarni sanaydi.
func WordFreq(s string) map[string]int {
	// TODO
	return nil
}

// ReverseRunes: "salom 👋" → "👋 molas" (byte EMAS, rune bo'yicha!)
func ReverseRunes(s string) string {
	// TODO
	return ""
}

// IsAnagram: faqat a-z. [26]int massiv bilan, map'siz.
func IsAnagram(a, b string) bool {
	// TODO
	return false
}

// ───────────── D5: struct va metodlar ─────────────

type Rect struct {
	W, H float64
}

// Area — value receiver.
func (r Rect) Area() float64 {
	// TODO
	return 0
}

// Scale — pointer receiver (asl struct o'zgarsin).
func (r *Rect) Scale(f float64) {
	// TODO
}

// IntStack — slice ustida stack.
type IntStack struct {
	// TODO: items []int
}

func (s *IntStack) Push(x int) {
	// TODO
}

// Pop: bo'sh bo'lsa (0, false).
func (s *IntStack) Pop() (int, bool) {
	// TODO
	return 0, false
}

func (s *IntStack) Len() int {
	// TODO
	return 0
}

// ───────────── D6: table-driven test yozish ─────────────

// ToRoman 1..3999 → rim raqami. Testni drills_test.go dagi TestD6 jadvaliga 3 ta o'z holatingizni qo'shing!
func ToRoman(n int) string {
	// TODO
	return ""
}
