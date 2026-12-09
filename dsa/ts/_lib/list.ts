// Linked list yordamchilari (LeetCode'dagi ListNode bilan bir xil)
export class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val: number = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function fromArray(arr: number[]): ListNode | null {
  const dummy = new ListNode();
  let cur = dummy;
  for (const v of arr) {
    cur.next = new ListNode(v);
    cur = cur.next;
  }
  return dummy.next;
}

export function toArray(head: ListNode | null, limit = 1000): number[] {
  const out: number[] = [];
  while (head && out.length < limit) {
    out.push(head.val);
    head = head.next;
  }
  return out;
}

// pos — oxirgi tugun ulanadigan indeks (-1 = sikl yo'q)
export function withCycle(arr: number[], pos: number): ListNode | null {
  const head = fromArray(arr);
  if (pos < 0 || !head) return head;
  let tail = head;
  let target: ListNode | null = null;
  let i = 0;
  for (let cur: ListNode | null = head; cur; cur = cur.next, i++) {
    if (i === pos) target = cur;
    tail = cur;
  }
  tail.next = target;
  return head;
}
