import TableOperations from '../../ui/TableOperations.tsx'
import Filter from '../../ui/Filter.tsx'
import SortBy from '../../ui/SortBy.tsx'

const filter_options = [
    { value: 'all', label: 'All' },
    { value: 'no-discount', label: 'No discount' },
    { value: 'with-discount', label: 'With discount' },
]

const sort_options = [
    { value: 'name-asc', label: 'Sort by name (A-Z)' },
    { value: 'name-desc', label: 'Sort by name (Z-A)' },
    { value: 'maxCapacity-asc', label: 'Sort by capacity (low first)' },
    { value: 'maxCapacity-desc', label: 'Sort by capacity (high first)' },
    { value: 'regularPrice-asc', label: 'Sort by price (low first)' },
    { value: 'regularPrice-desc', label: 'Sort by price (high first)' },
]

function CabinTableOperations() {
    return (
        <TableOperations>
            <Filter filterField="discount" options={filter_options} />
            <SortBy options={sort_options} />
        </TableOperations>
    )
}

export default CabinTableOperations
