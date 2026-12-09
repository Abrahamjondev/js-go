// W04D7 · #146 LRU Cache · Medium
// https://leetcode.com/problems/lru-cache/
//
// Ishga tushirish:  npm run lcgo lru-cache
// Avval TS'da yeching (dsa/ts), keyin Go'ga o'giring. Go'da nima boshqacha bo'ldi? — pastga yozing.
//
// Time:   O(?)
// Space:  O(?)
// Go'dagi farq:
package solution

// container/list + map[int]*list.Element — yoki o'zingizning doubly linked list'ingiz
type LRUCache struct {
	// TODO
}

func Constructor(capacity int) LRUCache { return LRUCache{} }

func (this *LRUCache) Get(key int) int { return -1 }

func (this *LRUCache) Put(key int, value int) {}
