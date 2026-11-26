import { useNavigate } from 'react-router-dom'
import { UserForm } from '../../components/users/UserForm'
import { PageHeader } from '../../components/common/PageHeader'
import { userService } from '../../services/userService'
import type { UserInput } from '../../types/user.types'

export function AddUser() {
  const navigate = useNavigate()
  async function create(input: UserInput) { await userService.create(input); navigate('/admin/users', { replace: true }) }
  return <><PageHeader title="Add user" subtitle="Create a normal user, administrator, or store owner." /><UserForm onSubmit={create} /></>
}
