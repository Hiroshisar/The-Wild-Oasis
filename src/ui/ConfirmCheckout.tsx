import styled from 'styled-components'
import Button from './Button'
import Heading from './Heading'

const StyledConfirmCheckOut = styled.div`
    width: 40rem;
    display: flex;
    flex-direction: column;
    gap: 1.2rem;

    & p {
        color: var(--color-grey-500);
        margin-bottom: 1.2rem;
    }

    & div {
        display: flex;
        justify-content: flex-end;
        gap: 1.2rem;
    }
`

function ConfirmCheckOut({
    resourceName,
    onConfirm,
    onCloseModal,
    disabled,
}: {
    resourceName: string
    onConfirm: () => void
    onCloseModal?: () => void
    disabled: boolean
}) {
    console.log('name', resourceName)
    return (
        <StyledConfirmCheckOut>
            <Heading as="h3">Checkout {resourceName}</Heading>
            <p>
                Are you sure you want to check out <br />
                <strong>{resourceName}</strong>?
            </p>
            <p>This action cannot be undone.</p>

            <div>
                <Button
                    size={'medium'}
                    variation="secondary"
                    onClick={onCloseModal}
                    disabled={disabled}
                >
                    Cancel
                </Button>
                <Button
                    size={'medium'}
                    variation="danger"
                    onClick={onConfirm}
                    disabled={disabled}
                >
                    Check out
                </Button>
            </div>
        </StyledConfirmCheckOut>
    )
}

export default ConfirmCheckOut
