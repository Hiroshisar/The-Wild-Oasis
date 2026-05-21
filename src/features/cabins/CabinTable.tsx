import Spinner from '../../ui/Spinner'
import CabinRow from './CabinRow'
import { useCabins } from './hooks/useCabins'
import Table from '../../ui/Table.tsx'
import { CabinType } from '../../utils/types.ts'
import Menus from '../../ui/Menus.tsx'
import { useSearchParams } from 'react-router-dom'

function CabinTable() {
    const { isLoading, data, error } = useCabins()
    const [searchParams] = useSearchParams()

    if (isLoading) return <Spinner />
    if (!data) return null

    const cabins = data as CabinType[]

    /*** FILTER ***/
    const filterValue = searchParams.get('discount') || 'all'
    let filteredCabins

    switch (filterValue) {
        case 'all':
            filteredCabins = cabins
            break
        case 'no-discount':
            filteredCabins = cabins.filter((cabin) => !cabin.discount)
            break
        case 'with-discount':
            filteredCabins = cabins.filter((cabin) => !!cabin.discount)
            break
        default:
            filteredCabins = cabins
    }

    /*** SORT ***/
    const sortBy = searchParams.get('sortBy') || ''

    const [field, direction] = sortBy.split('-') as [
        field: keyof CabinType,
        direction: 'asc' | 'desc',
    ]

    const sortedCabins = filteredCabins.sort((a, b) => {
        const modifier = direction === 'asc' ? 1 : -1

        const valueA = a[field]
        const valueB = b[field]

        if (typeof valueA === 'string' && typeof valueB === 'string') {
            return valueA.localeCompare(valueB) * modifier
        }

        return (Number(valueA) - Number(valueB)) * modifier
    })

    return (
        <>
            {error && !isLoading && <h1>Error loading cabins data!</h1>}
            <Menus>
                <Table columns={'0.6fr 1.8fr 2.2fr 1fr 1fr 1fr'}>
                    <Table.Header>
                        <div></div>
                        <div>Cabin</div>
                        <div>Capacity</div>
                        <div>Price</div>
                        <div>Discount</div>
                        <div></div>
                    </Table.Header>
                    <Table.Body
                        data={sortedCabins}
                        render={(item: CabinType) => (
                            <CabinRow key={item.id} cabin={item} />
                        )}
                    />
                </Table>
            </Menus>
        </>
    )
}

export default CabinTable
