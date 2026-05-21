import Button from '../../ui/Button'
import { useCheckout } from './hooks/useCheckout.ts'
import Modal from '../../ui/Modal.tsx'
import ConfirmCheckOut from '../../ui/ConfirmCheckout.tsx'

function CheckoutButton({
    bookingId,
    guestName,
}: {
    bookingId: number
    guestName: string
}) {
    const { checkout, isCheckingOut } = useCheckout()

    return (
        <Modal>
            <Modal.Open opens="confirmCheckout">
                <Button
                    variation="primary"
                    size="small"
                    disabled={isCheckingOut}
                >
                    Check out
                </Button>
            </Modal.Open>
            <Modal.Window name="confirmCheckout">
                <ConfirmCheckOut
                    resourceName={guestName}
                    onConfirm={() => checkout(bookingId)}
                    disabled={isCheckingOut}
                />
            </Modal.Window>
        </Modal>
    )
}

export default CheckoutButton
