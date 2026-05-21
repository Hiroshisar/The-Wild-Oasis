import ButtonIcon from '../../ui/ButtonIcon.tsx'
import { HiArrowRightOnRectangle } from 'react-icons/hi2'
import { useLogout } from './hooks/useLogout.ts'
import Spinner from '../../ui/Spinner.tsx'
import SpinnerMini from '../../ui/SpinnerMini.tsx'

function Logout() {
    const { logout, isLoggingOut } = useLogout()

    if (isLoggingOut) return <Spinner />

    return (
        <ButtonIcon onClick={() => logout()} disabled={isLoggingOut}>
            {!isLoggingOut ? <HiArrowRightOnRectangle /> : <SpinnerMini />}
        </ButtonIcon>
    )
}

export default Logout
