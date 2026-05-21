import { getToday } from '../utils/helpers'
import supabase from './supabase'
import {
    BookingType,
    BookingFilterType,
    SortByType,
    TablesUpdate,
    FilteredStaysType,
} from '../utils/types'
import { PAGE_SIZE } from '../utils/constants.ts'

export async function getBooking(id: number) {
    const { data, error } = await supabase
        .from('bookings')
        .select('*, cabins(*), guests(*)')
        .eq('id', id)
        .single()

    if (error) {
        console.error(error)
        throw new Error('Booking not found')
    }

    return data
}

export async function getBookings({
    filter,
    sortBy,
    page,
}: {
    filter: BookingFilterType | null
    sortBy: SortByType | null
    page: number | null
}): Promise<{ data: BookingType[]; count: number }> {
    let query = supabase
        .from('bookings')
        .select(
            'created_at, endDate, id, startDate, totalPrice, status, numNights, numGuests, cabins(name), guests(fullName, email)',
            { count: 'exact' }
        )

    if (filter) {
        if (filter.method === 'eq') query = query.eq(filter.field, filter.value)

        if (filter.method === 'gte')
            query = query.gte(filter.field, filter.value)

        if (filter.method === 'lte')
            query = query.lte(filter.field, filter.value)
    }

    if (sortBy) {
        query = query.order(sortBy.field, {
            ascending: sortBy.direction === 'asc',
        })
    }

    if (page) {
        const from = (page - 1) * PAGE_SIZE
        const to = from + PAGE_SIZE - 1

        query = query.range(from, to)
    }

    const { data, error, count } = await query

    if (error) {
        console.error(error)
        throw new Error('Cant get bookings')
    }

    return {
        data: data as BookingType[],
        count: count ?? 0,
    }
}

// Returns all BOOKINGS that are were created after the given date. Useful to get bookings created in the last 30 days, for example.
export async function getBookingsAfterDate(date: string) {
    const { data, error } = await supabase
        .from('bookings')
        .select('created_at, totalPrice, extrasPrice')
        .gte('created_at', date)
        .lte('created_at', getToday({ end: true }))

    if (error) {
        console.error(error)
        throw new Error('Bookings could not get loaded')
    }

    return data
}

// Returns all STAYS that are were created after the given date
export async function getStaysAfterDate(
    date: string
): Promise<FilteredStaysType[]> {
    const { data, error } = await supabase
        .from('bookings')
        // .select('*')
        .select('*, guests(fullName)')
        .gte('startDate', date)
        .lte('startDate', getToday())

    if (error) {
        console.error(error)
        throw new Error('Bookings could not get loaded')
    }

    return data
}

// Activity means that there is a check in or a checkout today
export async function getStaysTodayActivity() {
    const { data, error } = await supabase
        .from('bookings')
        .select('*, guests(fullName, nationality, countryFlag)')
        .or(
            `and(status.eq.unconfirmed,startDate.eq.${getToday()}),and(status.eq.checked-in,endDate.eq.${getToday()})`
        )
        .order('created_at')

    // Equivalent to this. But by querying this, we only download the data we actually need, otherwise we would need ALL bookings ever created
    // (stay.status === 'unconfirmed' && isToday(new Date(stay.startDate))) ||
    // (stay.status === 'checked-in' && isToday(new Date(stay.endDate)))

    if (error) {
        console.error(error)
        throw new Error('Bookings could not get loaded')
    }
    return data
}

export async function updateBooking(id: number, obj: TablesUpdate<'bookings'>) {
    const { data, error } = await supabase
        .from('bookings')
        .update(obj)
        .eq('id', id)
        .select()
        .single()

    if (error) {
        console.error(error)
        throw new Error('Booking could not be updated')
    }
    return data
}

export async function deleteBookingApi(id: number) {
    // REMEMBER RLS POLICIES
    const { data, error } = await supabase
        .from('bookings')
        .delete()
        .eq('id', id)

    if (error) {
        console.error(error)
        throw new Error('Booking could not be deleted')
    }
    return data
}
