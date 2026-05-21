import { UseQueryResult, useQuery } from '@tanstack/react-query'
import { BookingType } from '../../../utils/types'
import { getBooking } from '../../../services/apiBookings.ts'
import { useParams } from 'react-router-dom'

export function useBooking() {
    const { bookingId } = useParams()
    const { isLoading, data, error }: UseQueryResult<BookingType> = useQuery({
        queryKey: ['booking', bookingId],
        queryFn: () => getBooking(Number(bookingId) ?? 0),
        retry: false,
    })
    return {
        isLoading,
        data,
        error,
    }
}
