# JS + Go Roadmap — 8 hafta: AI'siz kod yozish va LeetCode

**Maqsad (2027-01-30 gacha):**
1. JS/TS va Go'da **AI'siz, bo'sh fayldan** ishlaydigan kod yozish
2. LeetCode Easy ≤ 15 daq, Medium ≤ 30 daq, **ikkala tilda**
3. Go backend lavozimiga topshira olish: concurrency, net/http, Go intervyu savollari

**Kunlik vaqt:** JS 1.5 soat + Go 1.5 soat + LeetCode 1–1.25 soat. To'liq kun → `MASTER-PLAN.md`

> `ROADMAP.md` — **nima** · `PLAN.md` — **qanday** · `PROGRESS.md` — **qayerdamiz**

## Strategiya: nega LeetCode yechilmayapti va buni qanday tuzatamiz
| Muammo | Sabab | Yechim |
|---|---|---|
| Masalani tushunaman, lekin kodga aylantira olmayman | Til "qo'lda" emas: `map`, `sort`, `slice` sintaksisini o'ylab yozasiz | **1–4-haftalar drill'lari:** tilni avtomatik qilish |
| Qayerdan boshlashni bilmayman | Pattern'lar tanish emas | Har hafta **bitta pattern**, `PLAN.md` dagi 6 qadamli usul |
| AI'siz qotib qolaman | AI "muskul"ni o'stirmagan | **Qat'iy qoida:** AI faqat review uchun, yozish uchun yo'q |
| Yechimni o'qisam tushunaman, keyin yoza olmayman | Passiv o'rganish | **Spaced repetition:** 3 va 7 kundan keyin xotiradan qayta yozish |

## Katta rasm
```
          W1          W2               W3               W4              W5              W6                W7               W8
 JS   →   Core        this, closure,   Event loop,      TS + Node        JS intervyu     Performance,      Pattern'lar,     Timed mock'lar
                      Heap, Queue      Promise          (framework'siz)  savollari       xotira            xavfsizlik
 Go   →   Sintaksis,  Interface,       Goroutine,       net/http,        Notifier        Go internals      Go intervyu      Timed mock'lar
          slice, map  error, generics  channel, context middleware       servisi (W5–6)  (GMP, GC, pprof)  savollari
 LC   →   Arrays &    Two pointers,    Stack, Binary    Linked list      Trees           Heap, Graphs      Backtracking,    Intervals, Trie,
          Hashing     Sliding window   search                                                              DP               aralash
```

---

## 1-hafta — Core (12-06 → 12-12)
| Kun | JS (1.5 soat) | Go (1.5 soat) | 🧩 LeetCode: TS → Go |
|---|---|---|---|
| 1 | Tiplar, coercion, `==`, `let/const/var`, TDZ · `npm run js w01 d1` | O'rnatish, `go mod`, sintaksis, nol qiymatlar, `iota` · `npm run go w01 D1` | #1 Two Sum |
| 2 | Massiv/satr API: `slice/splice`, `sort` tuzog'i · d2 | Funksiyalar, ko'p qiymat qaytarish, `defer`, error · D2 | #49 Group Anagrams |
| 3 | Obyekt, `Map/Set`, destructuring, `?.` · d3 | **Slice'lar:** len/cap, append tuzog'i, `copy` · D3 | #347 Top K Frequent |
| 4 | Scope, hoisting, **closure** · d4 | Map, `string`/`[]byte`/`[]rune`, `strings.Builder` · D4 | #238 Product Except Self |
| 5 | DSA idiomlari: `charCodeAt`, 26-massiv, two pointers · d5 | Struct, metodlar, value/pointer receiver · D5 | #128 Longest Consecutive |
| 6 | Polyfill'lar: map/filter/reduce · d6 | Table-driven test, `go test -run` · D6 | #169 Majority Element |
| 7 | **Takror:** W1 drill'larini bo'sh fayldan qayta yozish (30 daq) | **Takror:** xuddi shunday | #217 Contains Duplicate |

## 2-hafta — Funksiyalar va tiplar (12-13 → 12-19)
| Kun | JS | Go | 🧩 LeetCode |
|---|---|---|---|
| 1 | `this`, `call/apply/bind` · w02 d1 | Pointer'lar chuqur · w02 D1 | #125 Valid Palindrome |
| 2 | Closure pattern'lari: memoize, debounce, curry · d2 | **Interface**, type switch, nil-interface tuzog'i · D2 | #167 Two Sum II |
| 3 | Prototip, `class`, `#private` · d3 | **Error'lar:** `%w`, `errors.Is/As`, maxsus xato · D3 | #15 3Sum |
| 4 | Iterator, generator · d4 | **Generics:** Map/Filter/Reduce, `cmp.Ordered` · D4 | #11 Container Most Water |
| 5 | Stack, Queue (O(1)) · d5 | `sort`, `slices`, `maps` paketlari · D5 | #121 Best Time Buy/Sell |
| 6 | **Heap / PriorityQueue** ⭐ · d6 | `container/heap`, Set, Queue · D6 | #3 Longest Substring |
| 7 | Takror | Takror | #424 Char Replacement |

## 3-hafta — Asinxronlik va Concurrency (12-20 → 12-26)
| Kun | JS | Go | 🧩 LeetCode |
|---|---|---|---|
| 1 | **Event loop:** micro/macrotask, bashorat · w03 d1 | **Goroutine**, WaitGroup · w03 D1 | #20 Valid Parentheses |
| 2 | Promise asoslari, promisify · d2 | **Channel**, pipeline, fan-in · D2 | #155 Min Stack |
| 3 | `Promise.all/allSettled/race/any` ni yozish · d3 | Mutex, `-race` detector · D3 | #739 Daily Temperatures |
| 4 | async/await, retry + backoff, timeout · d4 | **context:** cancel, timeout · D4 | #150 Evaluate RPN |
| 5 | Concurrency limit, EventEmitter · d5 | **Worker pool** · D5 | #704 Binary Search |
| 6 | LinkedList, **UnionFind** · d6 | Limitli parallel fetch, xatoda bekor qilish · D6 | #33 Search Rotated |
| 7 | Takror | Takror | #153 Find Min Rotated |

## 4-hafta — TypeScript, Node, Go HTTP (12-27 → 01-02)
| Kun | JS | Go | 🧩 LeetCode |
|---|---|---|---|
| 1 | TS: union, narrowing, `never` · w04 d1 + `types.types.ts` | `net/http`, `ServeMux` (1.22 pattern'lari), JSON · w04 D1 | #206 Reverse Linked List |
| 2 | TS: generics, utility type'larni o'zingiz yozish · `npm run typecheck` | Middleware: request ID, recover · D2 | #21 Merge Two Lists |
| 3 | Node: `fs/promises`, rekursiv walk · d3 | Store interface, `sync.RWMutex` · D3 | #141 Linked List Cycle |
| 4 | Node: framework'siz HTTP server · d4 | **Graceful shutdown** · D4 | #143 Reorder List |
| 5 | deepEqual, deepClone (sikl bilan) · d5 | HTTP client, retry, `httptest` · D5 | #19 Remove Nth |
| 6 | get(path), flatten · d6 | `slog`, config (env) | #2 Add Two Numbers |
| 7 | **1-oy imtihoni:** W1–W4 dan 6 ta tasodifiy drill, 60 daqiqa, AI'siz | Xuddi shunday | #146 LRU Cache ⭐ |

> 5–8-haftalar drill fayllari 4-hafta oxirida **sizning zaif joylaringizga qarab** yaratiladi (`PROGRESS.md` → Weak Areas).

## 5-hafta — JS intervyu + Go loyiha I (01-03 → 01-09)
| Kun | JS (1 soat) | Go (2 soat) | 🧩 LeetCode |
|---|---|---|---|
| 1 | Output-prediction savollari: closure, `this` | **Notifier servisi:** loyiha tuzilmasi (`cmd/`, `internal/`) | #226 Invert Tree |
| 2 | Output-prediction: event loop, hoisting | `database/sql` + pgx, migratsiya | #104 Max Depth |
| 3 | `interview/js.md` 1–20 | Redis Streams consumer group | #543 Diameter |
| 4 | `interview/js.md` 21–40 | Retry, idempotency, DLQ | #100 Same Tree |
| 5 | Mini: JS'da LRU cache (Map tartibi) | Unit + integration testlar | #102 Level Order |
| 6 | Mini: JS'da rate limiter | `/metrics` (client_golang), Dockerfile (distroless) | #98 Validate BST |
| 7 | Takror | Takror | #235 LCA |

## 6-hafta — Chuqurlik (01-10 → 01-16) · 🚀 arizalar boshlanadi
| Kun | JS | Go | 🧩 LeetCode |
|---|---|---|---|
| 1 | V8: hidden class, inline cache (asoslar) | Notifier → Helm chart, ShopFlow'ga ulash | #703 Kth Largest |
| 2 | Xotira: GC, memory leak'lar (closure, timer, listener) | **Go internals:** slice header, map ichidan | #1046 Last Stone |
| 3 | Node: streams, backpressure | **GMP scheduler**, goroutine narxi | #973 K Closest |
| 4 | Node: cluster, worker_threads | GC, escape analysis (`-gcflags=-m`) | #200 Islands |
| 5 | Profiling: `--inspect`, flamegraph | **pprof**, benchmark (`testing.B`) | #133 Clone Graph |
| 6 | `interview/js.md` takror | `interview/go.md` 1–20 | #994 Rotting Oranges |
| 7 | Takror | Takror | #207 Course Schedule |

## 7-hafta — Pattern'lar va intervyu savollari (01-17 → 01-23)
| Kun | JS | Go | 🧩 LeetCode |
|---|---|---|---|
| 1 | Xavfsizlik: XSS, prototype pollution, ReDoS | Goroutine leak'lar, `context` xatolari | #78 Subsets |
| 2 | Design pattern'lar: module, observer, factory | Functional options, embedding | #39 Combination Sum |
| 3 | `interview/js.md` to'liq | `interview/go.md` 21–40 | #46 Permutations |
| 4 | Tezlik mashqi: 3 Easy, 45 daqiqa (JS) | Tezlik mashqi: 3 Easy, 45 daqiqa (Go) | #70 Climbing Stairs |
| 5 | Medium: 30 daqiqa, ovoz chiqarib | Medium: 30 daqiqa, ovoz chiqarib | #198 House Robber |
| 6 | Zaif pattern'lar takrori | Zaif pattern'lar takrori | #322 Coin Change |
| 7 | Takror | Takror | #300 LIS |

## 8-hafta — Mock'lar (01-24 → 01-30)
| Kun | Ish | 🧩 LeetCode |
|---|---|---|
| 1 | **Coding mock #1 (JS):** 2 Medium, 45 daqiqa, Claude intervyuer | #56 Merge Intervals |
| 2 | **Coding mock #2 (Go):** 2 Medium, 45 daqiqa | #57 Insert Interval |
| 3 | Go intervyu: concurrency savollari + jonli kod (worker pool, 15 daqiqa) | #53 Max Subarray |
| 4 | JS intervyu: event loop + `Promise.all` jonli yozish | #55 Jump Game |
| 5 | Weak Areas'dagi 5 ta masala, ikkala tilda | #208 Trie |
| 6 | **Coding mock #3:** til tasodifiy tanlanadi | #1143 LCS |
| 7 | Yakun | #210 Course Schedule II |

---

## Muvaffaqiyat mezonlari
- [ ] `npm run status` → LeetCode TS 56/56, Go 56/56
- [ ] W1–W4 drill'lari: JS 59/59 test, Go 23/23 test funksiyasi
- [ ] Bo'sh fayldan, AI'siz: `Promise.all`, debounce, MinHeap (JS); worker pool, `container/heap`, HTTP server + graceful shutdown (Go). Har biri ≤ 15 daqiqada
- [ ] Easy ≤ 15 daq, Medium ≤ 30 daq (ikkala tilda), yechimni ovoz chiqarib tushuntira olish
- [ ] Notifier (Go) servisi ShopFlow bilan K8s'da ishlaydi → CV'da Go loyiha
- [ ] 3 ta coding mock, oxirgisi "Hire"
