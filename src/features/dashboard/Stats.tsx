import { FilteredBookingType, FilteredStaysType } from '../../utils/types.ts'
import Stat from './Stat.tsx'
import {
    HiOutlineBanknotes,
    HiOutlineBriefcase,
    HiOutlineCalendarDays,
    HiOutlineChartBar,
} from 'react-icons/hi2'
import { formatCurrency } from '../../utils/helpers.ts'

function Stats({
    bookings,
    confirmedStays,
    numDays,
    cabinsCount,
}: {
    bookings: FilteredBookingType[]
    confirmedStays: FilteredStaysType[]
    numDays: number
    cabinsCount: number
}) {
    const numBookings = bookings?.length
    const sales = bookings?.reduce(
        (total, booking) => total + (booking.totalPrice ?? 0),
        0
    )
    const checkIns = confirmedStays?.length
    const occupation =
        confirmedStays?.reduce(
            (total, booking) => total + (booking.numNights ?? 0),
            0
        ) ?? 0
    const occupancyRate = Math.round(
        (occupation / (numDays * cabinsCount)) * 100
    )

    return (
        <>
            <Stat
                title="bookings"
                color="blue"
                icon={<HiOutlineBriefcase />}
                value={numBookings}
            />
            <Stat
                title="Sales"
                color="green"
                icon={<HiOutlineBanknotes />}
                value={formatCurrency(sales ?? 0)}
            />
            <Stat
                title="Check in"
                color="indigo"
                icon={<HiOutlineCalendarDays />}
                value={checkIns}
            />
            <Stat
                title="Occupancy rate"
                color="yellow"
                icon={<HiOutlineChartBar />}
                value={`${occupancyRate}%`}
            />
        </>
    )
}

export default Stats
