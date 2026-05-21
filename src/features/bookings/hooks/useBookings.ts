import { UseQueryResult, useQuery, useQueryClient } from '@tanstack/react-query'
import { BookingFilterType, BookingType, SortByType } from '../../../utils/types'
import { getBookings } from '../../../services/apiBookings.ts'
import { useSearchParams } from 'react-router-dom'
import { PAGE_SIZE } from '../../../utils/constants.ts'

export function useBookings() {
    const queryClient = useQueryClient()
    const [searchParams] = useSearchParams()

    /*** FILTER ***/
    const filterValue = searchParams.get('status')
    const filter: BookingFilterType | null =
        !filterValue || filterValue === 'all'
            ? null
            : { field: 'status', value: filterValue, method: 'eq' }

    /*** SORT ***/
    const sortByRaw = searchParams.get('sortBy') || 'startDate-desc'
    const [field, direction] = sortByRaw.split('-')
    const sortBy: SortByType = {
        field: field as keyof BookingType,
        direction: direction === 'asc' ? 'asc' : 'desc',
    }

    /*** PAGINATION ***/
    const page = !searchParams.get('page')
        ? 1
        : Number(searchParams.get('page'))

    const {
        isLoading,
        data: { data: bookings, count } = { data: [], count: 0 },
        error,
    }: UseQueryResult<{ data: BookingType[]; count: number }> = useQuery({
        queryKey: ['bookings', filter, sortBy, page],
        queryFn: () => getBookings({ filter, sortBy, page }),
    })

    /*** PRE-FETCHING ***/
    const pageCount = Math.ceil(count / PAGE_SIZE)

    if (pageCount > page)
        queryClient.prefetchQuery({
            queryKey: ['bookings', filter, sortBy, page + 1],
            queryFn: () => getBookings({ filter, sortBy, page: page + 1 }),
        })

    if (page > 1)
        queryClient.prefetchQuery({
            queryKey: ['bookings', filter, sortBy, page - 1],
            queryFn: () => getBookings({ filter, sortBy, page: page - 1 }),
        })

    /*** RETURN ***/
    return {
        isLoading,
        bookings,
        count,
        error,
    }
}
