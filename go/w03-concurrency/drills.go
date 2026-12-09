// Go · 3-hafta · Concurrency: goroutine, channel, select, sync, context
// npm run go w03   |   npm run go w03 D5     (testlar -race bilan ishlaydi!)
package concurrency

import (
	"context"
	"time"
)

// ───────────── D1: goroutine + WaitGroup ─────────────

// ParallelSum: nums'ni `parts` bo'lakka bo'lib, har birini alohida goroutine'da yig'adi.
func ParallelSum(nums []int, parts int) int {
	// TODO (sync.WaitGroup; natijalarni slice'ga index bo'yicha yozing — mutex'siz)
	return 0
}

// ───────────── D2: channel, pipeline, fan-in ─────────────

// Gen 1..n ni channel'ga yozadi va yopadi.
func Gen(n int) <-chan int {
	// TODO
	ch := make(chan int)
	close(ch)
	return ch
}

// Square kirgan har sonning kvadratini chiqaradi; kirish yopilsa — chiqishni ham yopadi.
func Square(in <-chan int) <-chan int {
	// TODO
	ch := make(chan int)
	close(ch)
	return ch
}

// Merge bir nechta channel'ni bittaga qo'shadi (fan-in). Hammasi yopilganda chiqish yopiladi.
func Merge(cs ...<-chan int) <-chan int {
	// TODO
	ch := make(chan int)
	close(ch)
	return ch
}

// ───────────── D3: Mutex ─────────────

// SafeCounter — ko'p goroutine'dan xavfsiz.
type SafeCounter struct {
	// TODO: sync.Mutex + map[string]int
}

func NewSafeCounter() *SafeCounter { return &SafeCounter{} }

func (c *SafeCounter) Inc(key string) {
	// TODO
}

func (c *SafeCounter) Value(key string) int {
	// TODO
	return 0
}

// ───────────── D4: context ─────────────

// DoWork d vaqt "ishlaydi" (time.After). ctx oldinroq bekor bo'lsa → ctx.Err() qaytaradi. select ishlating.
func DoWork(ctx context.Context, d time.Duration) error {
	// TODO
	return nil
}

// ───────────── D5: worker pool ─────────────

// WorkerPool: `workers` ta goroutine jobs'ni bajaradi. Natija tartibi = jobs tartibi.
func WorkerPool(jobs []int, workers int, fn func(int) int) []int {
	// TODO (jobs channel + index)
	return nil
}

// ───────────── D6: limitli parallel yuklash (errgroup'siz) ─────────────

// FetchAll: bir vaqtda eng ko'pi `limit` ta fetch. Birinchi xatoda qolganlarini ctx orqali bekor qiling
// va o'sha xatoni qaytaring. Muvaffaqiyatli bo'lsa url → natija map.
func FetchAll(ctx context.Context, urls []string, limit int, fetch func(context.Context, string) (int, error)) (map[string]int, error) {
	// TODO (semaphore: make(chan struct{}, limit); context.WithCancel; sync.Mutex yoki channel)
	return nil, nil
}
