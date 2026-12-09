# PLAN — AI'siz kod yozishni qanday o'rganamiz

## 0. Asosiy qoida: AI siyosati
| Mumkin ✅ | Mumkin emas ❌ |
|---|---|
| MDN, go.dev/doc, pkg.go.dev | Copilot / AI autocomplete (VS Code'da **o'chiring**) |
| Yechgandan keyin Claude'dan review | Kod yozishdan oldin AI'dan "qanday qilaman" deb so'rash |
| 20 daqiqa qotib qolsangiz Claude'dan **hint** (💡1 → 💡2 → 💡3) | Tayyor yechimni ko'chirish |
| Yechimni tushungach, **ertasi kuni bo'sh fayldan** qayta yozish | Yechimni o'qib "tushundim" deb o'tib ketish |

VS Code'da: `.vscode/settings.json` da inline suggestion'lar o'chirilgan (shu papka uchun).

## 1. LeetCode: 6 qadamli usul (har masala uchun)
| # | Qadam | Vaqt | Nima qilasiz |
|---|---|---|---|
| 1 | **O'qish** | 3 daq | Input/output, cheklovlar. 2 ta edge case'ni yozing (bo'sh, 1 element, dublikat, manfiy) |
| 2 | **Qo'lda yechish** | 3 daq | Misolni qog'ozda, kodsiz yeching. Qanday qadamlar qildingiz? |
| 3 | **Brute force** | 2 daq | Eng oddiy yechimni ayting va uning Big-O sini |
| 4 | **Pattern** | 5 daq | "Bu qaysi pattern?" → `dsa/README.md` dagi signal jadvali |
| 5 | **Kod** | 15 daq | Avval TS: `npm run lc <nom>`, keyin Go: `npm run lcgo <nom>` |
| 6 | **Tahlil** | 5 daq | Time/Space, "signal" qatori, Go'da nima boshqacha bo'ldi |

**20 daqiqa qoidasi:** 20 daqiqada siljimasangiz → 💡 hint oling. 40 daqiqada ham bo'lmasa → yechimni o'rganing, `PROGRESS.md` ga ❌ qo'ying, **ertaga bo'sh fayldan** qayta yozing.

**Spaced repetition:** ✅ o'zi yechgan → 7 kundan keyin qayta · 💡 hint bilan → 3 kun · ❌ → ertaga. Sana `PROGRESS.md` → Takror ustunida.

## 2. Drill protokoli (JS va Go)
1. `npm run js w01 d3` (yoki `npm run go w01 D3`) → testlar qizil
2. Faqat hujjat bilan yozing, testlar yashil bo'lguncha
3. **Tozalash:** ortiqcha kod, nomlar, Big-O
4. **Ertasi kuni ertalab 10 daqiqa:** kechagi drill'dan bitta funksiyani bo'sh faylda xotiradan yozing (`notes/scratch.ts` / `notes/scratch.go`)

## 3. JS'dan Go'ga o'girishda e'tibor beradigan joylar
| JS | Go |
|---|---|
| `new Map()`, `new Set()` | `map[K]V{}`, `map[T]struct{}{}` |
| `arr.push(x)` | `s = append(s, x)` (⚠️ qaytgan qiymatni yozing!) |
| `arr.pop()` | `x := s[len(s)-1]; s = s[:len(s)-1]` |
| `arr.shift()` (O(n)!) | `q = q[1:]` yoki head indeks |
| `arr.sort((a,b)=>a-b)` | `slices.Sort(s)` / `sort.Ints(s)` |
| `[...arr]` | `slices.Clone(s)` / `append([]int(nil), s...)` |
| `s[i]` (belgi) | `s[i]` — **byte**! Unicode uchun `[]rune(s)` |
| Heap yo'q, o'zingiz yozasiz | `container/heap` (5 metod) |
| `Infinity` | `math.MaxInt` |
| Rekursiyada closure | `var dfs func(int) int; dfs = func(...)` |
| Backtracking: `path.slice()` | `append([]int(nil), path...)` ⚠️ nusxalamasangiz hamma natija bir xil bo'lib qoladi |

## 4. Hafta yakuni (7-kun)
- [ ] Haftaning barcha drill'lari yashilmi? (`npm run status`)
- [ ] 2 ta drill'ni bo'sh fayldan, vaqt bilan qayta yozish
- [ ] Haftaning LeetCode'laridan 2 tasini qayta yechish (TS va Go)
- [ ] `PROGRESS.md` → Weak Areas

## 5. Resurslar
**JS:** https://javascript.info (asosiy, 1–2-qismlar) · MDN · *You Don't Know JS Yet* (scope, this, async) · https://www.typescriptlang.org/docs/handbook/
**Go:** https://go.dev/tour · https://gobyexample.com · *Learning Go*, Jon Bodner · https://go.dev/doc/effective_go · https://go.dev/blog/slices-intro
**DSA:** https://neetcode.io/roadmap (pattern'lar bo'yicha video tushuntirishlar) · LeetCode Explore cards
