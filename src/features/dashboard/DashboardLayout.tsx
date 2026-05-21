import styled from 'styled-components'
import { useRecentBookings } from './hooks/useRecentBookings.ts'
import { useRecentStays } from './hooks/useRecentStays.ts'
import Spinner from '../../ui/Spinner.tsx'
import Stats from './Stats.tsx'
import { useCabins } from '../cabins/hooks/useCabins.ts'
import SalesChart from './SalesChart.tsx'
import DurationChart from './DurationChart.tsx'
import TodayActivity from '../check-in-out/TodayActivity.tsx'

const StyledDashboardLayout = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    grid-template-rows: auto 34rem auto;
    gap: 2.4rem;
`

function DashboardLayout() {
    const { bookings, isLoading: isLoadingBookings } = useRecentBookings()
    const {
        confirmedStays,
        isLoading: isLoadingStays,
        numDays,
    } = useRecentStays()
    const { data: cabins, isLoading: isLoadingCabins } = useCabins()

    if (isLoadingBookings || isLoadingStays || isLoadingCabins)
        return <Spinner />

    return (
        <StyledDashboardLayout>
            <Stats
                bookings={bookings ?? []}
                confirmedStays={confirmedStays ?? []}
                numDays={numDays}
                cabinsCount={cabins?.length ?? 0}
            />
            <TodayActivity />
            <DurationChart confirmedStays={confirmedStays ?? []} />
            <SalesChart bookings={bookings ?? []} numDays={numDays} />
        </StyledDashboardLayout>
    )
}

export default DashboardLayout
