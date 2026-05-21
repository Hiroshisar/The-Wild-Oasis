import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteBookingApi } from '../../../services/apiBookings.ts'
import toast from 'react-hot-toast'

export function useDeleteBooking() {
    const queryClient = useQueryClient()

    const { mutate: deleteBooking, isPending: isDeleting } = useMutation({
        mutationFn: (id: number) => deleteBookingApi(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['booking'] })
            queryClient.invalidateQueries({ queryKey: ['bookings'] })
            toast.success(`Booking successfully deleted`)
        },
        onError: (err: Error) => {
            toast.error(err.message)
        },
    })

    return { isDeleting, deleteBooking }
}
