import { useQueryClient, useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { updateCabin as updateCabinApi } from '../../../services/apiCabins'
import { CabinType } from '../../../utils/types'

export function useUpdateCabin() {
    const queryClient = useQueryClient()
    const { isLoading: isEditing, mutate: updateCabin } = useMutation({
        mutationFn: (newCabin: CabinType) => updateCabinApi(newCabin),
        onSuccess: () => {
            toast.success('New cabin succesfully edited')
            queryClient.invalidateQueries({
                queryKey: ['cabins'],
            })
        },
        onError: (err: Error) => toast.error(err.message),
    })

    return { isEditing, updateCabin }
}
