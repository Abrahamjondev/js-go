package concurrency

import (
	"context"
	"errors"
	"reflect"
	"slices"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func eq(t *testing.T, name string, got, want any) {
	t.Helper()
	if !reflect.DeepEqual(got, want) {
		t.Errorf("%s:\n  got  %#v\n  want %#v", name, got, want)
	}
}

func collect(ch <-chan int) []int {
	var out []int
	timeout := time.After(time.Second)
	for {
		select {
		case v, ok := <-ch:
			if !ok {
				return out
			}
			out = append(out, v)
		case <-timeout:
			return append(out, -999) // channel yopilmadi!
		}
	}
}

func TestD1(t *testing.T) {
	nums := make([]int, 1000)
	for i := range nums {
		nums[i] = i + 1
	}
	eq(t, "ParallelSum", []int{ParallelSum(nums, 4), ParallelSum(nums, 7), ParallelSum([]int{5}, 3)}, []int{500500, 500500, 5})
}

func TestD2(t *testing.T) {
	eq(t, "Gen", collect(Gen(3)), []int{1, 2, 3})
	eq(t, "Square(Gen)", collect(Square(Gen(4))), []int{1, 4, 9, 16})
	got := collect(Merge(Gen(3), Gen(2)))
	slices.Sort(got)
	eq(t, "Merge", got, []int{1, 1, 2, 2, 3})
}

func TestD3(t *testing.T) {
	c := NewSafeCounter()
	var wg sync.WaitGroup
	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Inc("k")
		}()
	}
	wg.Wait()
	eq(t, "SafeCounter", c.Value("k"), 1000)
}

func TestD4(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Millisecond)
	defer cancel()
	start := time.Now()
	err := DoWork(ctx, time.Second)
	if !errors.Is(err, context.DeadlineExceeded) || time.Since(start) > 200*time.Millisecond {
		t.Errorf("DoWork bekor qilinishi kerak edi: err=%v, vaqt=%v", err, time.Since(start))
	}
	eq(t, "DoWork tugaydi", DoWork(context.Background(), 5*time.Millisecond), nil)
}

func TestD5(t *testing.T) {
	var active, maxActive atomic.Int32
	fn := func(x int) int {
		n := active.Add(1)
		for {
			m := maxActive.Load()
			if n <= m || maxActive.CompareAndSwap(m, n) {
				break
			}
		}
		time.Sleep(5 * time.Millisecond)
		active.Add(-1)
		return x * 10
	}
	got := WorkerPool([]int{1, 2, 3, 4, 5, 6, 7, 8}, 3, fn)
	eq(t, "WorkerPool tartib", got, []int{10, 20, 30, 40, 50, 60, 70, 80})
	if maxActive.Load() > 3 || maxActive.Load() < 2 {
		t.Errorf("bir vaqtda %d ta worker ishladi, 3 ta kutilgan", maxActive.Load())
	}
}

func TestD6(t *testing.T) {
	var active, maxActive atomic.Int32
	fetch := func(ctx context.Context, url string) (int, error) {
		n := active.Add(1)
		defer active.Add(-1)
		for {
			m := maxActive.Load()
			if n <= m || maxActive.CompareAndSwap(m, n) {
				break
			}
		}
		select {
		case <-time.After(10 * time.Millisecond):
			return len(url), nil
		case <-ctx.Done():
			return 0, ctx.Err()
		}
	}
	res, err := FetchAll(context.Background(), []string{"a", "bb", "ccc", "dddd", "eeeee"}, 2, fetch)
	eq(t, "FetchAll", []any{res, err}, []any{map[string]int{"a": 1, "bb": 2, "ccc": 3, "dddd": 4, "eeeee": 5}, nil})
	if maxActive.Load() > 2 {
		t.Errorf("limit 2, lekin %d ta parallel ishladi", maxActive.Load())
	}

	boom := errors.New("boom")
	var calls atomic.Int32
	failing := func(ctx context.Context, url string) (int, error) {
		calls.Add(1)
		if url == "bad" {
			return 0, boom
		}
		select {
		case <-time.After(time.Second):
			return 1, nil
		case <-ctx.Done():
			return 0, ctx.Err()
		}
	}
	start := time.Now()
	_, err = FetchAll(context.Background(), []string{"bad", "x", "y", "z"}, 4, failing)
	if !errors.Is(err, boom) || time.Since(start) > 500*time.Millisecond {
		t.Errorf("birinchi xato qaytishi va qolganlar bekor bo'lishi kerak: err=%v vaqt=%v", err, time.Since(start))
	}
}
