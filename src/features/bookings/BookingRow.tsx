import styled from 'styled-components'
import { format, isToday } from 'date-fns'

import Tag from '../../ui/Tag'
import Table from '../../ui/Table'

import { formatCurrency } from '../../utils/helpers'
import { formatDistanceFromNow } from '../../utils/helpers'
import { BookingType } from '../../utils/types'
import Menus from '../../ui/Menus.tsx'
import {
    HiArrowDownOnSquare,
    HiArrowUpOnSquare,
    HiEye,
    HiTrash,
} from 'react-icons/hi2'
import { useNavigate } from 'react-router-dom'
import { useCheckout } from '../check-in-out/hooks/useCheckout.ts'
import Spinner from '../../ui/Spinner.tsx'
import { useDeleteBooking } from './hooks/useDeleteBooking.ts'
import Modal from '../../ui/Modal.tsx'
import ConfirmDelete from '../../ui/ConfirmDelete.tsx'
import ConfirmCheckOut from '../../ui/ConfirmCheckout.tsx'

const Cabin = styled.div`
    font-size: 1.6rem;
    font-weight: 600;
    color: var(--color-grey-600);
    font-family: 'Sono';
`

const Stacked = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.2rem;

    & span:first-child {
        font-weight: 500;
    }

    & span:last-child {
        color: var(--color-grey-500);
        font-size: 1.2rem;
    }
`

const Amount = styled.div`
    font-family: 'Sono', serif;
    font-weight: 500;
`

function BookingRow({
    booking: {
        id: bookingId,
        startDate,
        endDate,
        numNights,
        totalPrice,
        status,
        guests: { fullName, email },
        cabins: { name },
    },
}: {
    booking: BookingType
}) {
    const navigate = useNavigate()
    const { checkout, isCheckingOut } = useCheckout()
    const { deleteBooking, isDeleting } = useDeleteBooking()

    const statusToTagName = {
        unconfirmed: 'blue',
        'checked-in': 'green',
        'checked-out': 'silver',
    } as const

    if (isCheckingOut || isDeleting) return <Spinner />
    return (
        <Table.Row>
            <Cabin>{name}</Cabin>

            <Stacked>
                <span>{fullName}</span>
                <span>{email}</span>
            </Stacked>

            <Stacked>
                <span>
                    {isToday(new Date(startDate))
                        ? 'Today'
                        : formatDistanceFromNow(startDate)}{' '}
                    &rarr; {numNights} night stay
                </span>
                <span>
                    {format(new Date(startDate), 'MMM dd yyyy')} &mdash;{' '}
                    {format(new Date(endDate), 'MMM dd yyyy')}
                </span>
            </Stacked>

            <Tag type={statusToTagName[status]}>{status.replace('-', ' ')}</Tag>

            <Amount>{formatCurrency(totalPrice)}</Amount>

            <Modal>
                <Menus.Menu>
                    <Menus.Toggle id={bookingId} />
                    <Menus.List id={bookingId}>
                        <Menus.Button
                            icon={<HiEye />}
                            onClick={() => navigate(`/bookings/${bookingId}`)}
                        >
                            See details
                        </Menus.Button>
                        {status === 'unconfirmed' ? (
                            <>
                                <Menus.Button
                                    icon={<HiArrowDownOnSquare />}
                                    onClick={() =>
                                        navigate(`/checkin/${bookingId}`)
                                    }
                                >
                                    Check in
                                </Menus.Button>
                                <Modal.Open opens="deleteBooking">
                                    <Menus.Button icon={<HiTrash />}>
                                        Delete
                                    </Menus.Button>
                                </Modal.Open>
                            </>
                        ) : (
                            <></>
                        )}
                        {status === 'checked-in' ? (
                            <Modal.Open opens="confirmCheckout">
                                <Menus.Button
                                    icon={<HiArrowUpOnSquare />}
                                    disabled={isCheckingOut}
                                >
                                    Check out
                                </Menus.Button>
                            </Modal.Open>
                        ) : (
                            <></>
                        )}
                    </Menus.List>
                </Menus.Menu>
                <Modal.Window name="confirmCheckout">
                    <ConfirmCheckOut
                        resourceName={fullName}
                        onConfirm={() => checkout(bookingId)}
                        disabled={isCheckingOut}
                    />
                </Modal.Window>
                <Modal.Window name="deleteBooking">
                    <ConfirmDelete
                        resourceName="booking"
                        onConfirm={() => deleteBooking(bookingId)}
                        disabled={isDeleting}
                    />
                </Modal.Window>
            </Modal>
        </Table.Row>
    )
}

export default BookingRow
