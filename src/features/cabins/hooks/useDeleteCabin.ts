import { useQueryClient, useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { deleteCabin as deleteCabinApi } from '../../../services/apiCabins'

export function useDeleteCabin() {
    const queryClient = useQueryClient()

    const { isLoading: isDeleting, mutate: deleteCabin } = useMutation({
        mutationFn: (id: number) => deleteCabinApi(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['cabins'],
            })
            toast.success('Successfully deleted')
        },
        onError: (err: Error) => toast.error(err.message),
    })

    return { isDeleting, deleteCabin }
}
