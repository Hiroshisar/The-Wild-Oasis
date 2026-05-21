import styled from 'styled-components'
import { SelectType } from '../utils/types.ts'

const StyledSelect = styled.select<{ type?: 'white' | 'regular' }>`
    font-size: 1.4rem;
    padding: 0.8rem 1.2rem;
    border: 1px solid
        ${(props) =>
            props.type === 'white'
                ? 'var(--color-grey-100)'
                : 'var(--color-grey-300)'};
    border-radius: var(--border-radius-sm);
    background-color: var(--color-grey-0);
    font-weight: 500;
    box-shadow: var(--shadow-sm);
`

function Select({ activeValue, options, onChange, ...props }: SelectType) {
    return (
        <StyledSelect
            value={activeValue}
            onChange={(e) => onChange(e)}
            {...props}
        >
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </StyledSelect>
    )
}

export default Select
