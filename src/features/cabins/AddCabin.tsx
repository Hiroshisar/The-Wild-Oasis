import Button from '../../ui/Button.tsx'
import Modal from '../../ui/Modal.tsx'
import CreateCabinForm from './CreateCabinForm.tsx'

function AddCabin() {
    return (
        <Modal>
            <Modal.Open opens="cabin-form">
                <Button size="medium" variation="primary">
                    Add Cabin
                </Button>
            </Modal.Open>
            <Modal.Window name="cabin-form">
                <CreateCabinForm />
            </Modal.Window>
        </Modal>
    )
}

export default AddCabin
