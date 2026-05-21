import { SortType } from '../utils/types.ts'
import Select from './Select.tsx'
import { ChangeEvent } from 'react'
import { useSearchParams } from 'react-router-dom'

function SortBy({ options }: SortType) {
    const [searchParams, setSearchParams] = useSearchParams()
    const sortBy = searchParams.get('sortBy') ?? ''

    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        searchParams.set('sortBy', e.target.value)
        setSearchParams(searchParams)
    }
    return (
        <Select
            activeValue={sortBy}
            options={options}
            onChange={handleChange}
        />
    )
}

export default SortBy
