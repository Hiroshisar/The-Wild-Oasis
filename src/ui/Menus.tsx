import styled from 'styled-components'
import {
    MouseEvent,
    createContext,
    LegacyRef,
    ReactElement,
    useContext,
    useState,
} from 'react'
import { createPortal } from 'react-dom'
import { HiEllipsisVertical } from 'react-icons/hi2'
import useOutsideClick from '../hooks/useOutsideClick.ts'

const Menu = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
`

const StyledToggle = styled.button`
    background: none;
    border: none;
    padding: 0.4rem;
    border-radius: var(--border-radius-sm);
    transform: translateX(0.8rem);
    transition: all 0.2s;

    &:hover {
        background-color: var(--color-grey-100);
    }

    & svg {
        width: 2.4rem;
        height: 2.4rem;
        color: var(--color-grey-700);
    }
`

const StyledList = styled.ul<{ $position: { x: number; y: number } }>`
    position: fixed;

    background-color: var(--color-grey-0);
    box-shadow: var(--shadow-md);
    border-radius: var(--border-radius-md);

    right: ${(props) => props.$position.x}px;
    top: ${(props) => props.$position.y}px;
`

const StyledButton = styled.button`
    width: 100%;
    text-align: left;
    background: none;
    border: none;
    padding: 1.2rem 2.4rem;
    font-size: 1.4rem;
    transition: all 0.2s;

    display: flex;
    align-items: center;
    gap: 1.6rem;

    &:hover {
        background-color: var(--color-grey-50);
    }

    & svg {
        width: 1.6rem;
        height: 1.6rem;
        color: var(--color-grey-400);
        transition: all 0.3s;
    }
`

interface CommonProps {
    children: ReactElement | ReactElement[] | string
}
interface ListProps {
    id: number
}
interface ToggleProps {
    id: number
}
interface ButtonProps {
    icon?: ReactElement
    onClick?: () => void
    disabled?: boolean
}

type PositionType = {
    x: number
    y: number
}

const MenusContext = createContext({
    openId: -1,
    position: { x: 0, y: 0 },
    open: (_: number) => {},
    close: () => {},
    setPosition: (_: PositionType) => {},
})

function Menus({ children }: CommonProps) {
    const [openId, setOpenId] = useState<number>(-1)
    const [position, setPosition] = useState<{ x: number; y: number }>({
        x: 20,
        y: 20,
    })
    const open = setOpenId
    const close = () => setOpenId(-1)

    return (
        <MenusContext.Provider
            value={{ openId, open, close, setPosition, position }}
        >
            <div>{children}</div>
        </MenusContext.Provider>
    )
}

function List({ id, children }: ListProps & CommonProps) {
    const { openId, close, position } = useContext(MenusContext)
    const ref = useOutsideClick<HTMLUListElement>(close, false)

    if (id !== openId) return null

    return createPortal(
        <StyledList
            ref={ref as LegacyRef<HTMLUListElement>}
            $position={position}
        >
            {children}
        </StyledList>,
        document.body
    )
}
function Toggle({ id }: ToggleProps) {
    const { openId, open, close, setPosition } = useContext(MenusContext)

    const handleClick = (e: MouseEvent<HTMLButtonElement>): void => {
        e.stopPropagation()
        const rect = e.currentTarget.getBoundingClientRect()

        if (openId === -1 || openId !== id) {
            open(id)
            setPosition({
                x: window.innerWidth - rect.width - rect.x,
                y: rect.y + rect.height + 8,
            })
        } else close()
    }

    return (
        <StyledToggle onClick={(e) => handleClick(e)}>
            <HiEllipsisVertical />
        </StyledToggle>
    )
}
function Button({
    icon,
    onClick,
    disabled = false,
    children,
}: ButtonProps & CommonProps) {
    const { close } = useContext(MenusContext)

    const handleClick = () => {
        onClick?.()
        close()
    }

    return (
        <li>
            <StyledButton onClick={handleClick} disabled={disabled}>
                {icon}
                <span>{children}</span>
            </StyledButton>
        </li>
    )
}

Menus.Menu = Menu
Menus.Toggle = Toggle
Menus.List = List
Menus.Button = Button

export default Menus
