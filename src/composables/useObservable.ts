import { onScopeDispose, ref, type Ref } from 'vue'
import type { Observable } from 'dexie'

/**
 * Bridge a Dexie `liveQuery` Observable into a Vue ref. The ref updates whenever
 * the underlying data changes, and the subscription is cleaned up automatically
 * when the owning component/scope is disposed.
 */
export function useObservable<T>(observable: Observable<T>, initial: T): Ref<T> {
  const value = ref(initial) as Ref<T>
  const subscription = observable.subscribe({
    next: (next) => {
      value.value = next
    },
    error: (err) => console.error('[live query] error', err),
  })
  onScopeDispose(() => subscription.unsubscribe())
  return value
}
