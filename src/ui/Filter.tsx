import styled, { css } from 'styled-components'
import { useSearchParams } from 'react-router-dom'
import { FilterType } from '../utils/types.ts'

const StyledFilter = styled.div`
    border: 1px solid var(--color-grey-100);
    background-color: var(--color-grey-0);
    box-shadow: var(--shadow-sm);
    border-radius: var(--border-radius-sm);
    padding: 0.4rem;
    display: flex;
    gap: 0.4rem;
`

const FilterButton = styled.button<{ $active: boolean }>`
    background-color: var(--color-grey-0);
    border: none;

    ${(props) =>
        props.$active &&
        css`
            background-color: var(--color-brand-600);
            color: var(--color-brand-50);
        `}

    border-radius: var(--border-radius-sm);
    font-weight: 500;
    font-size: 1.4rem;
    /* To give the same height as select */
    padding: 0.44rem 0.8rem;
    transition: all 0.3s;

    &:hover:not(:disabled) {
        background-color: var(--color-brand-600);
        color: var(--color-brand-50);
    }
`

function Filter({ filterField, options }: FilterType) {
    const [searchParams, setSearchParams] = useSearchParams()
    const activeFilter = searchParams.get(filterField) || options[0].value

    function handleClick(value: string) {
        if (searchParams.get('page')) searchParams.set('page', `${1}`)
        if (value !== activeFilter) {
            searchParams.set(filterField, value)
            setSearchParams(searchParams)
        } else {
            searchParams.set(filterField, 'all')
            setSearchParams(searchParams)
        }
    }
    return (
        <StyledFilter>
            {options.map((opt) => (
                <FilterButton
                    key={opt.value}
                    onClick={() => handleClick(opt.value)}
                    $active={activeFilter === opt.value}
                    disabled={activeFilter === opt.value}
                >
                    {opt.label}
                </FilterButton>
            ))}
        </StyledFilter>
    )
}

export default Filter
