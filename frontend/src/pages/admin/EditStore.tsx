import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'
import { Loader } from '../../components/common/Loader'
import { storeService } from '../../services/storeService'
import type { StoreRecord } from '../../types/store.types'

export function EditStore() {
  const { id = '' } = useParams(); const navigate = useNavigate(); const [store, setStore] = useState<StoreRecord | null>(null); const [error, setError] = useState('')
  useEffect(() => { void storeService.get(id).then(setStore).catch((reason) => setError(reason instanceof Error ? reason.message : 'Store could not load')) }, [id])
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const values = new FormData(event.currentTarget); try { await storeService.update(id, { name: String(values.get('name')), email: String(values.get('email')), address: String(values.get('address')) }); navigate('/admin/stores') } catch (reason) { setError(reason instanceof Error ? reason.message : 'Store could not be updated') } }
  if (!store && !error) return <Loader />
  return <><PageHeader title="Edit store" subtitle="Update store contact and address details." />{error && <div className="alert">{error}</div>}{store && <form className="panel editor-form" onSubmit={submit}><label>Store name<input name="name" defaultValue={store.name} required /></label><label>Store email<input name="email" type="email" defaultValue={store.email} required /></label><label>Address<input name="address" defaultValue={store.address} maxLength={400} required /></label><button className="button button-primary">Save changes</button></form>}</>
}
