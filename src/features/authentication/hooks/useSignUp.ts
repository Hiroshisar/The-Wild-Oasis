import { useMutation } from '@tanstack/react-query'
import { signUp as signUpApi } from '../../../services/apiAuth.ts'
import toast from 'react-hot-toast'

type SignUpDataType = {
    fullName: string
    email: string
    password: string
}

export function useSignUp() {
    const { mutate: signUp, isPending: isSigningUp } = useMutation({
        mutationFn: ({ fullName, email, password }: SignUpDataType) =>
            signUpApi({ fullName, email, password }),
        onSuccess: (data) => {
            toast.success(
                `User ${data?.user?.user_metadata?.fullName ?? ''} successfully created! Please check your email address.`
            )
        },
        onError: () => {
            toast.error('User not created.')
        },
    })

    return { signUp, isSigningUp }
}
