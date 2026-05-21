import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { logout as logoutApi } from '../../../services/apiAuth.ts'
import toast from 'react-hot-toast'

export function useLogout() {
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    const { mutate: logout, isPending: isLoggingOut } = useMutation({
        mutationFn: logoutApi,
        onSuccess: () => {
            queryClient.removeQueries({ type: 'all' })
            toast.success('Logout successfully')
            navigate('/login', { replace: true })
        },
        onError: (err: Error) => {
            toast.error(err.message)
        },
    })

    return {
        logout,
        isLoggingOut,
    }
}
