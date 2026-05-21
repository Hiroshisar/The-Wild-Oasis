import styled from 'styled-components'
import { Tables, TablesInsert } from '../../utils/types'
import { formatCurrency } from '../../utils/helpers'
import CreateCabinForm from './CreateCabinForm'
import { useDeleteCabin } from './hooks/useDeleteCabin'
import { HiPencil, HiSquare2Stack, HiTrash } from 'react-icons/hi2'
import { useInsertCabin } from './hooks/useInsertCabin'
import Modal from '../../ui/Modal.tsx'
import ConfirmDelete from '../../ui/ConfirmDelete.tsx'
import Table from '../../ui/Table.tsx'
import Menus from '../../ui/Menus.tsx'
/*
const TableRow = styled.div`
    display: grid;
    grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr;
    column-gap: 2.4rem;
    align-items: center;
    padding: 1.4rem 2.4rem;

    &:not(:last-child) {
        border-bottom: 1px solid var(--color-grey-100);
    }
`
*/
const Img = styled.img`
    display: block;
    width: 6.4rem;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    object-position: center;
    transform: scale(1.5) translateX(-7px);
`

const Cabin = styled.div`
    font-size: 1.6rem;
    font-weight: 600;
    color: var(--color-grey-600);
    font-family: 'Sono';
`

const Price = styled.div`
    font-family: 'Sono', serif;
    font-weight: 600;
`

const Discount = styled.div`
    font-family: 'Sono', serif;
    font-weight: 500;
    color: var(--color-green-700);
`

type Cabin = Tables<'cabins'>
type CabinInsert = TablesInsert<'cabins'>

function CabinRow({ cabin }: { cabin: Cabin }) {
    const { isDeleting, deleteCabin } = useDeleteCabin()
    const { isInserting, insertCabin } = useInsertCabin()

    const {
        id: cabinId,
        name,
        maxCapacity,
        regularPrice,
        discount,
        image,
        description,
    } = cabin

    const isWorking = isInserting || isDeleting

    const handleDuplicate = () => {
        const duplicate: CabinInsert = {
            name: `Copy of ${name}`,
            maxCapacity,
            regularPrice,
            discount,
            image,
            description,
        }

        insertCabin(duplicate)
    }
    return (
        <Table.Row>
            <Img src={image ?? ''} />
            <Cabin>{name}</Cabin>
            <div>Fits up to {maxCapacity} guests</div>
            <Price>{formatCurrency(regularPrice || 0)}</Price>
            {discount ? (
                <Discount>{formatCurrency(discount || 0)}</Discount>
            ) : (
                <span>&mdash;</span>
            )}
            <Modal>
                <Menus.Menu>
                    <Menus.Toggle id={cabinId} />
                    <Menus.List id={cabinId}>
                        <Menus.Button
                            icon={<HiSquare2Stack />}
                            onClick={() => handleDuplicate()}
                        >
                            Duplicate
                        </Menus.Button>
                        <Modal.Open opens="edit">
                            <Menus.Button icon={<HiPencil />}>
                                Edit
                            </Menus.Button>
                        </Modal.Open>
                        <Modal.Open opens="delete">
                            <Menus.Button icon={<HiTrash />}>
                                Delete
                            </Menus.Button>
                        </Modal.Open>
                    </Menus.List>

                    <Modal.Window name="edit">
                        <CreateCabinForm cabinToEdit={cabin} />
                    </Modal.Window>
                    <Modal.Window name="delete">
                        <ConfirmDelete
                            resourceName="cabin"
                            onConfirm={() => deleteCabin(cabinId)}
                            disabled={isWorking}
                        />
                    </Modal.Window>
                </Menus.Menu>
            </Modal>
        </Table.Row>
    )
}

export default CabinRow
