import { useSearchParams } from 'react-router-dom'
import { subDays } from 'date-fns'
import { useQuery } from '@tanstack/react-query'
import { getBookingsAfterDate } from '../../../services/apiBookings.ts'

export function useRecentBookings() {
    const [searchParams] = useSearchParams()

    const numDays = !searchParams.get('last') ? 7 : searchParams.get('last')

    const queryDate = subDays(new Date(), Number(numDays)).toISOString()

    const { isLoading, data: bookings } = useQuery({
        queryFn: () => getBookingsAfterDate(queryDate),
        queryKey: ['bookings', 'last', numDays],
    })

    return { isLoading, bookings }
}
