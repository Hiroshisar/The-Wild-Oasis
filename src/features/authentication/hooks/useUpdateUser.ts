import { UpdateUserType } from '../../../utils/types.ts'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateUser as updateUserApi } from '../../../services/apiAuth.ts'
import toast from 'react-hot-toast'

export function useUpdateUser() {
    const queryClient = useQueryClient()
    const { mutate: updateUser, isPending: isUpdatingUser } = useMutation({
        mutationFn: (userData: UpdateUserType) => updateUserApi(userData),
        onSuccess: ({ user }) => {
            queryClient.setQueryData(['user'], user)
            toast.success('Updated successfully')
        },
        onError: () => {
            toast.error('Error updating user')
        },
    })

    return { updateUser, isUpdatingUser }
}
