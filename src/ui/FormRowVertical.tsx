import { ReactNode } from 'react'
import styled from 'styled-components'

const StyledFormRowVertical = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    margin-bottom: 2rem;
`

const Label = styled.label`
    font-weight: 500;
`

function FormRowVertical({
    label,
    children,
}: {
    label?: string
    children: ReactNode
}) {
    return (
        <StyledFormRowVertical>
            {label && <Label>{label}</Label>}
            {children}
        </StyledFormRowVertical>
    )
}

export default FormRowVertical
