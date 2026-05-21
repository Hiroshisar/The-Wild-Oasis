import styled from 'styled-components'

import BookingDataBox from './BookingDataBox'
import Row from '../../ui/Row'
import Heading from '../../ui/Heading'
import Tag from '../../ui/Tag'
import ButtonGroup from '../../ui/ButtonGroup'
import Button from '../../ui/Button'
import ButtonText from '../../ui/ButtonText'

import { useMoveBack } from '../../hooks/useMoveBack'
import { BookingType } from '../../utils/types'
import { useBooking } from './hooks/useBooking.ts'
import Spinner from '../../ui/Spinner.tsx'
import Empty from '../../ui/Empty.tsx'
import { useNavigate } from 'react-router-dom'
import { useCheckout } from '../check-in-out/hooks/useCheckout.ts'
import { useDeleteBooking } from './hooks/useDeleteBooking.ts'
import Modal from '../../ui/Modal.tsx'
import ConfirmDelete from '../../ui/ConfirmDelete.tsx'

const HeadingGroup = styled.div`
    display: flex;
    gap: 2.4rem;
    align-items: center;
`

function BookingDetail() {
    const { data, isLoading } = useBooking()
    const { checkout, isCheckingOut } = useCheckout()
    const { deleteBooking, isDeleting } = useDeleteBooking()

    const navigate = useNavigate()
    const booking = data as BookingType

    const moveBack = useMoveBack()

    if (isLoading) return <Spinner />
    if (!booking || !booking.id) return <Empty resource="booking" />

    const statusToTagName = {
        unconfirmed: 'blue',
        'checked-in': 'green',
        'checked-out': 'silver',
    } as const

    return (
        <>
            <Row type="horizontal">
                <HeadingGroup>
                    <Heading as="h1">Booking #{booking.id}</Heading>
                    <Tag type={statusToTagName[booking.status]}>
                        {booking.status.replace('-', ' ')}
                    </Tag>
                </HeadingGroup>
                <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
            </Row>

            <BookingDataBox booking={booking} />
            <Modal>
                <ButtonGroup>
                    {booking.status === 'unconfirmed' && (
                        <>
                            <Button
                                onClick={() =>
                                    navigate(`/checkin/${booking.id}`)
                                }
                                disabled={booking.status !== 'unconfirmed'}
                            >
                                Check in
                            </Button>
                            <Modal.Open opens="deleteBooking">
                                <Button disabled={isDeleting}>Delete</Button>
                            </Modal.Open>
                        </>
                    )}

                    {booking.status === 'checked-in' && (
                        <Button
                            onClick={() => checkout(booking.id)}
                            disabled={isCheckingOut}
                        >
                            Check out
                        </Button>
                    )}
                    <Button variation="secondary" onClick={moveBack}>
                        Back
                    </Button>
                </ButtonGroup>
                <Modal.Window name="deleteBooking">
                    <ConfirmDelete
                        resourceName="booking"
                        onConfirm={() =>
                            deleteBooking(booking.id, {
                                onSuccess: () => {
                                    navigate(-1)
                                },
                            })
                        }
                        disabled={isDeleting}
                    />
                </Modal.Window>
            </Modal>
        </>
    )
}

export default BookingDetail
