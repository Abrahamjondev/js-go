# Go intervyu savollari

## Asoslar (W1–W2)
- [ ] 1. Go'ning asosiy xususiyatlari va nima uchun backend'da mashhur
- [ ] 2. Nol qiymatlar (zero values). `var s []int` va `s := []int{}` farqi
- [ ] 3. Array va slice farqi. Slice header: pointer, len, cap
- [ ] 4. `append` qachon yangi massiv ajratadi? Aliasing tuzog'i misoli
- [ ] 5. Map ichida qanday ishlaydi? Iteratsiya tartibi nega tasodifiy?
- [ ] 6. Map goroutine-safe'mi? Nima qilasiz?
- [ ] 7. `string`, `[]byte` va `[]rune`. `len("salom👋")` = ?
- [ ] 8. Value va pointer receiver: qachon qaysi biri?
- [ ] 9. Interface'lar implicit implement qilinadi: afzalligi
- [ ] 10. **nil interface tuzog'i:** `var p *T = nil; var i I = p; i == nil` → ?
- [ ] 11. Empty interface (`any`) va type assertion / type switch
- [ ] 12. Error handling falsafasi. `%w`, `errors.Is`, `errors.As`
- [ ] 13. `panic` va `recover`: qachon ishlatish mumkin?
- [ ] 14. `defer` tartibi (LIFO) va argumentlar qachon hisoblanadi?
- [ ] 15. Generics: type parameter, constraint, `comparable`, `cmp.Ordered`
- [ ] 16. Embedding va inheritance farqi
- [ ] 17. Paketlar, `internal/`, eksport qoidasi (katta harf)

## Concurrency (W3) ⭐ eng ko'p so'raladi
- [ ] 18. Goroutine va OS thread farqi. Goroutine qancha xotira oladi?
- [ ] 19. Buffered va unbuffered channel
- [ ] 20. Yopilgan channel'dan o'qish va yozish nima beradi? nil channel-chi?
- [ ] 21. `select` va `default` case
- [ ] 22. `sync.WaitGroup`, `Mutex`, `RWMutex`, `Once`
- [ ] 23. Channel yoki mutex: qachon qaysi biri? ("Share memory by communicating")
- [ ] 24. Race condition va `-race` detector
- [ ] 25. Deadlock misoli va qanday topiladi
- [ ] 26. **Goroutine leak:** misol va oldini olish
- [ ] 27. `context`: cancel, timeout, value. Nima uchun birinchi argument?
- [ ] 28. Worker pool, fan-in/fan-out, pipeline pattern'lari
- [ ] 29. `errgroup` nima qiladi?
- [ ] 30. `sync/atomic` qachon kerak?

## Runtime va performance (W6)
- [ ] 31. **GMP scheduler:** G, M, P nima?
- [ ] 32. Go GC qanday ishlaydi (concurrent mark-sweep)? GOGC
- [ ] 33. Stack va heap. Escape analysis (`-gcflags=-m`)
- [ ] 34. pprof bilan CPU va xotira profiling
- [ ] 35. Benchmark yozish (`testing.B`), `b.ReportAllocs`
- [ ] 36. `strings.Builder` nega `+=` dan tez?
- [ ] 37. `sync.Pool` qachon foydali?

## Backend (W4–W5)
- [ ] 38. `net/http`: Handler interface, ServeMux, middleware zanjiri
- [ ] 39. Graceful shutdown qanday qilinadi?
- [ ] 40. `database/sql`: connection pool sozlamalari, `rows.Close()` unutilsa nima bo'ladi?
- [ ] 41. Testlash: table-driven, `httptest`, interface orqali mock
- [ ] 42. Loyiha tuzilmasi: `cmd/`, `internal/`, `pkg/`
- [ ] 43. Konfiguratsiya, `slog`, structured logging

## Jonli yozish (bo'sh fayldan, ≤ 15 daqiqa)
- [ ] Worker pool · [ ] `container/heap` bilan top-K · [ ] Limitli parallel fetch (semaphore) · [ ] Thread-safe cache (RWMutex + TTL) · [ ] HTTP server + graceful shutdown · [ ] Rate limiter (`time.Ticker` yoki token bucket) · [ ] Pipeline (gen → square → merge)
