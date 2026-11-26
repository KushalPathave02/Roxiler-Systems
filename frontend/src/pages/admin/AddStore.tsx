import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { StoreForm } from '../../components/stores/StoreForm'
import { PageHeader } from '../../components/common/PageHeader'
import { storeService } from '../../services/storeService'
import { userService } from '../../services/userService'
import { useAsyncData } from '../../hooks/useAsyncData'
import { Loader } from '../../components/common/Loader'
import type { StoreInput } from '../../types/store.types'

export function AddStore() {
  const navigate = useNavigate()
  const loadOwners = useCallback(() => userService.list('?role=STORE_OWNER&pageSize=50'), [])
  const { data, loading, error } = useAsyncData(loadOwners)
  async function create(input: StoreInput) { await storeService.create(input); navigate('/admin/stores', { replace: true }) }
  return <><PageHeader title="Add a store" subtitle="Create a listing and link it to one owner account." />{loading && <Loader />}{error && <div className="alert">{error}</div>}{data && <StoreForm owners={data.data} onSubmit={create} />}</>
}
