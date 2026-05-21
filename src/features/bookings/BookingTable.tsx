import BookingRow from './BookingRow'
import Table from '../../ui/Table'
import Menus from '../../ui/Menus'
import { useBookings } from './hooks/useBookings.ts'
import Spinner from '../../ui/Spinner.tsx'
import { BookingType } from '../../utils/types.ts'
import Empty from '../../ui/Empty.tsx'
import Pagination from '../../ui/Pagination.tsx'

function BookingTable() {
    const { bookings, count, isLoading, error } = useBookings()

    if (isLoading) return <Spinner />

    if (!bookings?.length || error) return <Empty resource={'bookings'} />

    return (
        <>
            <Menus>
                <Table columns="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem">
                    <Table.Header>
                        <div>Cabin</div>
                        <div>Guest</div>
                        <div>Dates</div>
                        <div>Status</div>
                        <div>Amount</div>
                        <div></div>
                    </Table.Header>

                    <Table.Body
                        data={bookings}
                        render={(booking: BookingType) => (
                            <BookingRow key={booking.id} booking={booking} />
                        )}
                    />
                </Table>
                <Table.Footer>
                    <Pagination count={count} />
                </Table.Footer>
            </Menus>
        </>
    )
}

export default BookingTable
