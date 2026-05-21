import { useMutation, useQueryClient } from '@tanstack/react-query'
import { login as loginApi } from '../../../services/apiAuth.ts'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { CredentialType } from '../../../utils/types.ts'

export function useLogin() {
    const queryClient = useQueryClient()
    const navigate = useNavigate()
    const { mutate: login, isPending: isLoggingIn } = useMutation({
        mutationFn: ({ email, password }: CredentialType) =>
            loginApi({ email, password }),
        onSuccess: (data) => {
            queryClient.setQueryData(['user'], data.user)
            toast.success('Login successfully')
            navigate('/dashboard', { replace: true })
        },
        onError: (err: Error) => {
            toast.error(err.message)
        },
    })

    return {
        login,
        isLoggingIn,
    }
}
