import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateBooking } from '../../../services/apiBookings.ts'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { BreakfastType } from '../../../utils/types.ts'

export function useCheckin() {
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    const { mutate: checkin, isLoading: isCheckingIn } = useMutation({
        mutationFn: ({
            bookingId,
            breakfast,
        }: {
            bookingId: number
            breakfast: BreakfastType
        }) =>
            updateBooking(bookingId, {
                status: 'checked-in',
                isPaid: true,
                ...breakfast,
            }),

        onSuccess: (data) => {
            toast.success(`Booking ${data.id} successfully checked in.`)
            queryClient.invalidateQueries({ queryKey: ['booking'] })
            queryClient.invalidateQueries({ queryKey: ['bookings'] })
            queryClient.invalidateQueries({ queryKey: ['today-activity'] })
            navigate(`/`)
        },

        onError: () => {
            toast.error('Error while checking in')
        },
    })

    return { checkin, isCheckingIn }
}
