# JavaScript / TypeScript / Node intervyu savollari

Og'zaki javob bering. "Output nima?" savollarida avval **ishga tushirmasdan** ayting, keyin tekshiring.

## Core (W1–W2)
- [ ] 1. `var`, `let` va `const` farqi. TDZ nima?
- [ ] 2. Hoisting: funksiya e'lonlari va funksiya ifodalari
- [ ] 3. `==` va `===`. `[] == false` nega `true`?
- [ ] 4. `typeof null`, `typeof NaN`, `typeof []`. Massivni qanday aniqlaysiz?
- [ ] 5. Primitiv va reference tiplar. Funksiyaga obyekt uzatilsa nima bo'ladi?
- [ ] 6. Closure nima? Real misol (private state, memoize)
- [ ] 7. `for (var i...) setTimeout(() => console.log(i))` → output? `let` bilan-chi?
- [ ] 8. `this` 4 qoidasi: default, implicit, explicit, `new`. Arrow function'da `this`
- [ ] 9. `call`, `apply`, `bind` farqi
- [ ] 10. Prototip zanjiri. `class` aslida nima?
- [ ] 11. `Object.freeze` va `const` farqi. Shallow freeze
- [ ] 12. Shallow va deep copy. `structuredClone`
- [ ] 13. `Map` va oddiy obyekt: qachon qaysi biri? `WeakMap` nima uchun?
- [ ] 14. `[10, 1, 2].sort()` → output va nima uchun?
- [ ] 15. Iterator protokoli va generator'lar

## Async (W3)
- [ ] 16. Event loop: call stack, microtask queue, macrotask queue
- [ ] 17. `setTimeout(0)`, `Promise.then`, `queueMicrotask`: tartibi
- [ ] 18. Promise holatlari. `.then` zanjirida xato qanday tarqaladi?
- [ ] 19. `Promise.all`, `allSettled`, `race`, `any` farqlari va qachon qaysi biri
- [ ] 20. async/await ichida `forEach` nega kutmaydi? To'g'ri usul
- [ ] 21. Ketma-ket va parallel await: `await a(); await b();` va `Promise.all`
- [ ] 22. Unhandled rejection nima?
- [ ] 23. Debounce va throttle farqi, real misol
- [ ] 24. 1000 ta so'rovni bir vaqtda 5 tadan yuborish qanday qilinadi?

## TypeScript (W4)
- [ ] 25. `interface` va `type` farqi
- [ ] 26. `any`, `unknown`, `never` farqi
- [ ] 27. Generics: misol va constraint (`extends`)
- [ ] 28. Utility type'lar: `Partial`, `Pick`, `Omit`, `Record`, `ReturnType`. Biror birini yozib bering
- [ ] 29. Discriminated union va exhaustiveness check
- [ ] 30. Type narrowing usullari

## Node.js (W4–W6)
- [ ] 31. Node bitta thread'da qanday qilib ko'p so'rovga xizmat qiladi? libuv, thread pool
- [ ] 32. CPU-heavy ish event loop'ni bloklasa nima qilasiz? (worker_threads, queue)
- [ ] 33. Stream'lar va backpressure
- [ ] 34. CommonJS va ES modules farqi
- [ ] 35. `process.nextTick` va `setImmediate`
- [ ] 36. Memory leak'lar: global, closure, timer, listener. Qanday topasiz?
- [ ] 37. Graceful shutdown: SIGTERM'da nima qilish kerak?
- [ ] 38. Environment config va secret'lar
- [ ] 39. Error handling: operational va programmer xatolari
- [ ] 40. Node'da HTTP server framework'siz: qanday ishlaydi?

## Jonli yozish (bo'sh fayldan, ≤ 15 daqiqa)
- [ ] debounce · [ ] throttle · [ ] `Promise.all` · [ ] `bind` · [ ] deepClone · [ ] EventEmitter · [ ] curry · [ ] flatten · [ ] MinHeap · [ ] LRU (Map bilan)
