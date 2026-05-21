import { useQuery } from '@tanstack/react-query'
import { getCurrentUser } from '../../../services/apiAuth.ts'

export function useUser() {
    const { isLoading, data: user } = useQuery({
        queryKey: ['user'],
        queryFn: getCurrentUser,
        retry: false,
    })

    return { user, isLoading, isAuthenticated: user?.role === 'authenticated' }
}
