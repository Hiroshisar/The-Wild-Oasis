import { UseQueryResult, useQuery } from '@tanstack/react-query'
import { getCabins } from '../../../services/apiCabins'
import { Tables } from '../../../utils/types'

type Cabin = Tables<'cabins'>

export function useCabins() {
    const { isLoading, data, error }: UseQueryResult<Cabin[]> = useQuery({
        queryKey: ['cabins'],
        queryFn: getCabins,
    })

    return {
        isLoading,
        data,
        error,
    }
}
