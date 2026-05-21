import { useQuery, UseQueryResult } from '@tanstack/react-query'
import { getStaysTodayActivity } from '../../../services/apiBookings.ts'
import { BookingType } from '../../../utils/types.ts'

export function useTodayActivity() {
    const { data: activities, isLoading }: UseQueryResult<BookingType[]> =
        useQuery({
            queryFn: getStaysTodayActivity,
            queryKey: ['today-activity'],
        })

    return { activities, isLoading }
}
