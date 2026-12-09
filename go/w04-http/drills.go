// Go · 4-hafta · net/http backend (framework'siz)
// npm run go w04   |   npm run go w04 D2
package httpdrill

import (
	"context"
	"net"
	"net/http"
)

// ───────────── D1 + D3: handler'lar va Store (dependency injection) ─────────────

type Item struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

// Store — handler'lar shu interface orqali ishlaydi (testda MemStore, prod'da Postgres).
type Store interface {
	Create(name string) Item
	Get(id int) (Item, bool)
	List() []Item
}

// MemStore — goroutine-safe (sync.RWMutex), ID 1 dan boshlab oshadi.
type MemStore struct {
	// TODO
}

func NewMemStore() *MemStore { return &MemStore{} }

func (s *MemStore) Create(name string) Item  { return Item{} }      // TODO
func (s *MemStore) Get(id int) (Item, bool)  { return Item{}, false } // TODO
func (s *MemStore) List() []Item             { return nil }          // TODO: ID bo'yicha tartibda

// NewMux (Go 1.22+ pattern'lari: "GET /items/{id}", r.PathValue("id")):
//
//	GET  /health      → 200 {"status":"ok"}
//	POST /items       → body {"name":"x"} → 201 Item;  name bo'sh yoki JSON xato → 400 {"error":"..."}
//	GET  /items       → 200 [Item...]  (bo'sh bo'lsa [] — null EMAS!)
//	GET  /items/{id}  → 200 Item;  topilmasa → 404 {"error":"not found"};  id son emas → 400
//
// Har javob: Content-Type: application/json
func NewMux(store Store) http.Handler {
	// TODO
	return http.NewServeMux()
}

// ───────────── D2: middleware ─────────────

// RequestID: so'rovda X-Request-ID bo'lsa — javobga o'shani, bo'lmasa — yangisini (masalan crypto/rand hex) qo'yadi.
func RequestID(next http.Handler) http.Handler {
	// TODO
	return next
}

// Recover: handler panic qilsa → 500 {"error":"internal"}, server yiqilmaydi.
func Recover(next http.Handler) http.Handler {
	// TODO
	return next
}

// ───────────── D4: graceful shutdown ─────────────

// Serve ln'da h'ni ishga tushiradi. ctx bekor bo'lsa → srv.Shutdown (5s timeout) va nil qaytaradi.
// http.ErrServerClosed xato hisoblanmaydi.
func Serve(ctx context.Context, ln net.Listener, h http.Handler) error {
	// TODO
	<-ctx.Done()
	return nil
}

// ───────────── D5: HTTP client + retry ─────────────

// GetJSON url'dan JSON'ni out'ga o'qiydi. 5xx bo'lsa 3 martagacha qayta urinadi (oraliq 10ms),
// 4xx → darhol xato. ctx'ni hurmat qiling (http.NewRequestWithContext).
func GetJSON(ctx context.Context, c *http.Client, url string, out any) error {
	// TODO
	return nil
}
