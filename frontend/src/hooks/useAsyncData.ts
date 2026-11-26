import { useCallback, useEffect, useState } from 'react'

export function useAsyncData<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const reload = useCallback(async () => {
    setLoading(true); setError('')
    try { setData(await loader()) }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not load data') }
    finally { setLoading(false) }
  }, [loader])
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- Fetching data intentionally enters a loading state.
    void reload()
  }, [reload])
  return { data, loading, error, reload }
}
