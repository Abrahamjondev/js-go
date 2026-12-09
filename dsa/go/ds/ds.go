// Package ds — LeetCode Go masalalari uchun yordamchilar (ListNode, TreeNode, Node) va test funksiyalari.
package ds

import (
	"fmt"
	"math"
	"slices"
	"testing"
)

type ListNode struct {
	Val  int
	Next *ListNode
}

// List(1,2,3) → 1->2->3
func List(vals ...int) *ListNode {
	dummy := &ListNode{}
	cur := dummy
	for _, v := range vals {
		cur.Next = &ListNode{Val: v}
		cur = cur.Next
	}
	return dummy.Next
}

// Vals ro'yxatni slice'ga aylantiradi (sikl bo'lsa 1000 ta bilan cheklanadi).
func Vals(h *ListNode) []int {
	out := []int{}
	for ; h != nil && len(out) < 1000; h = h.Next {
		out = append(out, h.Val)
	}
	return out
}

// Cycle: oxirgi tugun pos-indeksdagi tugunga ulanadi (pos = -1 → sikl yo'q).
func Cycle(vals []int, pos int) *ListNode {
	head := List(vals...)
	if pos < 0 || head == nil {
		return head
	}
	var target, tail *ListNode
	i := 0
	for cur := head; cur != nil; cur, i = cur.Next, i+1 {
		if i == pos {
			target = cur
		}
		tail = cur
	}
	tail.Next = target
	return head
}

// Null — level-order massivda bo'sh tugun.
const Null = math.MinInt

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// Tree(3, 9, 20, Null, Null, 15, 7) — LeetCode level-order formati.
func Tree(vals ...int) *TreeNode {
	if len(vals) == 0 || vals[0] == Null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	q := []*TreeNode{root}
	for i := 1; len(q) > 0 && i < len(vals); {
		n := q[0]
		q = q[1:]
		if i < len(vals) && vals[i] != Null {
			n.Left = &TreeNode{Val: vals[i]}
			q = append(q, n.Left)
		}
		i++
		if i < len(vals) && vals[i] != Null {
			n.Right = &TreeNode{Val: vals[i]}
			q = append(q, n.Right)
		}
		i++
	}
	return root
}

// Level daraxtni level-order slice'ga aylantiradi (oxirgi Null'lar kesiladi).
func Level(root *TreeNode) []int {
	out := []int{}
	q := []*TreeNode{root}
	for len(q) > 0 {
		n := q[0]
		q = q[1:]
		if n == nil {
			out = append(out, Null)
			continue
		}
		out = append(out, n.Val)
		q = append(q, n.Left, n.Right)
	}
	for len(out) > 0 && out[len(out)-1] == Null {
		out = out[:len(out)-1]
	}
	return out
}

func Find(root *TreeNode, v int) *TreeNode {
	if root == nil || root.Val == v {
		return root
	}
	if l := Find(root.Left, v); l != nil {
		return l
	}
	return Find(root.Right, v)
}

// Node — Clone Graph uchun.
type Node struct {
	Val       int
	Neighbors []*Node
}

// Graph 1-indeksli adjacency list'dan graf quradi.
func Graph(adj [][]int) *Node {
	if len(adj) == 0 {
		return nil
	}
	nodes := make([]*Node, len(adj))
	for i := range adj {
		nodes[i] = &Node{Val: i + 1}
	}
	for i, ns := range adj {
		for _, v := range ns {
			nodes[i].Neighbors = append(nodes[i].Neighbors, nodes[v-1])
		}
	}
	return nodes[0]
}

// Adj grafni adjacency list'ga qaytaradi.
func Adj(n *Node) [][]int {
	if n == nil {
		return [][]int{}
	}
	seen := map[int]*Node{}
	stack := []*Node{n}
	for len(stack) > 0 {
		x := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		if _, ok := seen[x.Val]; ok {
			continue
		}
		seen[x.Val] = x
		stack = append(stack, x.Neighbors...)
	}
	out := make([][]int, len(seen))
	for v := 1; v <= len(seen); v++ {
		out[v-1] = []int{}
		for _, nb := range seen[v].Neighbors {
			out[v-1] = append(out[v-1], nb.Val)
		}
	}
	return out
}

// Eq — %v ko'rinishida taqqoslaydi (nil va bo'sh slice teng hisoblanadi).
func Eq(t *testing.T, name string, got, want any) {
	t.Helper()
	if g, w := fmt.Sprintf("%v", got), fmt.Sprintf("%v", want); g != w {
		t.Errorf("❌ %s\n     got:  %s\n     want: %s", name, g, w)
	} else {
		t.Logf("✅ %s", name)
	}
}

// Unordered2D — ichki va tashqi tartibni hisobga olmasdan taqqoslash uchun normalizatsiya.
func Unordered2D[T int | string](x [][]T) []string {
	out := make([]string, 0, len(x))
	for _, row := range x {
		r := slices.Clone(row)
		slices.Sort(r)
		out = append(out, fmt.Sprint(r))
	}
	slices.Sort(out)
	return out
}

// Unordered — 1D slice'ni saralab qaytaradi (asl slice o'zgarmaydi).
func Unordered(x []int) []int {
	r := slices.Clone(x)
	slices.Sort(r)
	return r
}
