import styled from 'styled-components'
import BookingDataBox from '../bookings/BookingDataBox'

import Row from '../../ui/Row'
import Heading from '../../ui/Heading'
import ButtonGroup from '../../ui/ButtonGroup'
import Button from '../../ui/Button'
import ButtonText from '../../ui/ButtonText'

import { useMoveBack } from '../../hooks/useMoveBack'
import { BookingType, BreakfastType, SettingsType } from '../../utils/types'
import { useBooking } from '../bookings/hooks/useBooking.ts'
import Empty from '../../ui/Empty.tsx'
import Spinner from '../../ui/Spinner.tsx'
import { useEffect, useState } from 'react'
import Checkbox from '../../ui/Checkbox.tsx'
import { formatCurrency } from '../../utils/helpers.ts'
import { useCheckin } from './hooks/useCheckin.ts'
import { useSettings } from '../settings/hooks/useSettings.ts'

const Box = styled.div`
    /* Box */
    background-color: var(--color-grey-0);
    border: 1px solid var(--color-grey-100);
    border-radius: var(--border-radius-md);
    padding: 2.4rem 4rem;
`

function CheckinBooking() {
    const [confirmPaid, setConfirmPaid] = useState<boolean>(false)
    const [addBreakfast, setAddBreakfast] = useState<boolean>(false)
    const { data: booking, isLoading: isLoadingBooking } = useBooking()
    const { settings, isLoading: isLoadingSettings } = useSettings()

    useEffect(() => setConfirmPaid(booking?.isPaid ?? false), [booking?.isPaid])

    const moveBack = useMoveBack()
    const { checkin, isCheckingIn } = useCheckin()

    if (isLoadingBooking || isLoadingSettings || isCheckingIn)
        return <Spinner />

    const {
        id: bookingId,
        guests,
        totalPrice,
        hasBreakfast,
        numNights,
        status,
    } = booking ?? ({} as BookingType)

    const { breakfastPrice } = settings ?? ({} as SettingsType)
    const optionalBreakfastPrice = (breakfastPrice ?? 1) * (numNights ?? 1)

    function handleCheckin() {
        if (addBreakfast) {
            checkin({
                bookingId,
                breakfast: {
                    hasBreakfast: true,
                    extrasPrice: optionalBreakfastPrice,
                    totalPrice: totalPrice + optionalBreakfastPrice,
                },
            })
        }
        if (confirmPaid) checkin({ bookingId, breakfast: {} as BreakfastType })
    }

    return (
        <>
            <Row type="horizontal">
                <Heading as="h1">Check in booking #{bookingId}</Heading>
                <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
            </Row>

            {booking ? (
                <BookingDataBox booking={booking} />
            ) : (
                <Empty resource={'booking'} />
            )}

            {!hasBreakfast && (
                <Box>
                    <Checkbox
                        checked={addBreakfast}
                        onChange={() => {
                            setAddBreakfast((choice) => !choice)
                            setConfirmPaid(false)
                        }}
                        id={bookingId}
                    >
                        {`Want optional breakfast for ${formatCurrency(optionalBreakfastPrice)}?`}
                    </Checkbox>
                </Box>
            )}

            <Box>
                <Checkbox
                    checked={confirmPaid}
                    onChange={() => setConfirmPaid((confirm) => !confirm)}
                    id={bookingId}
                    disabled={confirmPaid || isCheckingIn}
                >
                    {`I confirm  that ${guests.fullName} paid the total amount of ${!addBreakfast ? formatCurrency(totalPrice) : `${formatCurrency(totalPrice + optionalBreakfastPrice)} (${formatCurrency(totalPrice)} + ${formatCurrency(optionalBreakfastPrice)})`}.`}
                </Checkbox>
            </Box>

            <ButtonGroup>
                {status === 'unconfirmed' && (
                    <Button
                        onClick={handleCheckin}
                        disabled={!confirmPaid || isCheckingIn}
                    >
                        Check in booking #{bookingId}
                    </Button>
                )}
                <Button variation="secondary" onClick={moveBack}>
                    Back
                </Button>
            </ButtonGroup>
        </>
    )
}

export default CheckinBooking
