/**
 * JS · 4-hafta · D1–D2 · TypeScript type'lari (type-challenges uslubida)
 * Tekshirish: npm run typecheck   → xato bo'lmasa — hammasi to'g'ri
 *
 * Qoida: o'rnatilgan utility type'larni (Partial, Pick, ReturnType...) ishlatmang — o'zingiz yozing.
 * Har bir `TODO` ni almashtiring. Hozir `any` turgani uchun testlar xato beradi.
 */
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Expect<T extends true> = T;

type Todo = { title: string; done: boolean; tags: string[] };

// D1
export type MyPartial<T> = any; // TODO: mapped type + ?
export type MyReadonly<T> = any; // TODO
export type MyPick<T, K extends keyof T> = any; // TODO
export type MyRecord<K extends PropertyKey, V> = any; // TODO

// D2
export type MyExclude<T, U> = any; // TODO: conditional type (distributive)
export type MyOmit<T, K extends keyof T> = any; // TODO: MyPick + MyExclude
export type MyReturnType<F> = any; // TODO: infer
export type ElementOf<A> = any; // TODO: string[] → string
export type DeepReadonly<T> = any; // TODO: rekursiv

// ───────── testlar (o'zgartirmang) ─────────
export type Tests = [
  Expect<Equal<MyPartial<Todo>, { title?: string; done?: boolean; tags?: string[] }>>,
  Expect<Equal<MyReadonly<{ a: number }>, { readonly a: number }>>,
  Expect<Equal<MyPick<Todo, "title" | "done">, { title: string; done: boolean }>>,
  Expect<Equal<MyRecord<"a" | "b", number>, { a: number; b: number }>>,
  Expect<Equal<MyExclude<"a" | "b" | "c", "a">, "b" | "c">>,
  Expect<Equal<MyOmit<Todo, "tags">, { title: string; done: boolean }>>,
  Expect<Equal<MyReturnType<() => Promise<number>>, Promise<number>>>,
  Expect<Equal<ElementOf<string[]>, string>>,
  Expect<Equal<DeepReadonly<{ a: { b: number[] } }>, { readonly a: { readonly b: readonly number[] } }>>,
];
