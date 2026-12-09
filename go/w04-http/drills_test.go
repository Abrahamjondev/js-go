package httpdrill

import (
	"context"
	"encoding/json"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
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

type resp struct {
	code int
	ct   string
	body string
}

func do(h http.Handler, method, path, body string) resp {
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(method, path, strings.NewReader(body)))
	return resp{rec.Code, rec.Header().Get("Content-Type"), strings.TrimSpace(rec.Body.String())}
}

func TestD1(t *testing.T) {
	h := NewMux(NewMemStore())
	eq(t, "health", do(h, "GET", "/health", ""), resp{200, "application/json", `{"status":"ok"}`})
	eq(t, "bo'sh list", do(h, "GET", "/items", "").body, `[]`)
	eq(t, "create", do(h, "POST", "/items", `{"name":"olma"}`), resp{201, "application/json", `{"id":1,"name":"olma"}`})
	do(h, "POST", "/items", `{"name":"anor"}`)
	eq(t, "get", do(h, "GET", "/items/2", "").body, `{"id":2,"name":"anor"}`)
	eq(t, "list", do(h, "GET", "/items", "").body, `[{"id":1,"name":"olma"},{"id":2,"name":"anor"}]`)
	eq(t, "404", do(h, "GET", "/items/99", "").code, 404)
	eq(t, "400 id", do(h, "GET", "/items/abc", "").code, 400)
	eq(t, "400 name", do(h, "POST", "/items", `{"name":""}`).code, 400)
	eq(t, "400 json", do(h, "POST", "/items", `{oops`).code, 400)
	eq(t, "405 metod", do(h, "DELETE", "/health", "").code, 405)
}

func TestD2(t *testing.T) {
	h := Recover(RequestID(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/panic" {
			panic("boom")
		}
		w.WriteHeader(204)
	})))
	rec := httptest.NewRecorder()
	req := httptest.NewRequest("GET", "/", nil)
	req.Header.Set("X-Request-ID", "abc")
	h.ServeHTTP(rec, req)
	eq(t, "mavjud ID", rec.Header().Get("X-Request-ID"), "abc")
	rec = httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest("GET", "/", nil))
	if len(rec.Header().Get("X-Request-ID")) < 8 {
		t.Errorf("yangi X-Request-ID yaratilmadi: %q", rec.Header().Get("X-Request-ID"))
	}
	func() {
		defer func() {
			if r := recover(); r != nil {
				t.Errorf("Recover panic'ni ushlamadi: %v", r)
			}
		}()
		rec = httptest.NewRecorder()
		h.ServeHTTP(rec, httptest.NewRequest("GET", "/panic", nil))
		eq(t, "panic → 500", []any{rec.Code, strings.TrimSpace(rec.Body.String())}, []any{500, `{"error":"internal"}`})
	}()
}

func TestD3(t *testing.T) {
	s := NewMemStore()
	var wg sync.WaitGroup
	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			s.Create("x")
		}()
	}
	wg.Wait()
	ids := map[int]bool{}
	for _, it := range s.List() {
		ids[it.ID] = true
	}
	eq(t, "100 ta unikal ID", len(ids), 100)
	_, ok := s.Get(100)
	eq(t, "Get(100)", ok, true)
}

func TestD4(t *testing.T) {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	ctx, cancel := context.WithCancel(context.Background())
	done := make(chan error, 1)
	go func() {
		done <- Serve(ctx, ln, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { io.WriteString(w, "hi") }))
	}()
	client := &http.Client{Timeout: time.Second}
	res, err := client.Get("http://" + ln.Addr().String())
	if err != nil {
		t.Errorf("server javob bermadi: %v", err)
	} else {
		b, _ := io.ReadAll(res.Body)
		res.Body.Close()
		eq(t, "javob", string(b), "hi")
	}
	cancel()
	select {
	case err := <-done:
		eq(t, "Serve nil qaytaradi", err, nil)
	case <-time.After(2 * time.Second):
		t.Errorf("Serve ctx bekor bo'lgach to'xtamadi")
	}
}

func TestD5(t *testing.T) {
	var calls atomic.Int32
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch {
		case r.URL.Path == "/flaky" && calls.Add(1) < 3:
			w.WriteHeader(503)
		case r.URL.Path == "/missing":
			calls.Add(1)
			w.WriteHeader(404)
		default:
			json.NewEncoder(w).Encode(map[string]int{"n": 42})
		}
	}))
	defer srv.Close()
	var out map[string]int
	ctx5, cancel5 := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel5()
	err := GetJSON(ctx5, srv.Client(), srv.URL+"/flaky", &out)
	eq(t, "retry → muvaffaqiyat", []any{err, out["n"], calls.Load()}, []any{nil, 42, int32(3)})
	calls.Store(0)
	err = GetJSON(context.Background(), srv.Client(), srv.URL+"/missing", &out)
	eq(t, "4xx → retry yo'q", []any{err != nil, calls.Load()}, []any{true, int32(1)})
}
