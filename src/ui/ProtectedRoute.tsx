import { ReactElement, ReactNode, useEffect } from 'react'
import { useUser } from '../features/authentication/hooks/useUser.ts'
import Spinner from './Spinner.tsx'
import { useNavigate } from 'react-router-dom'

function ProtectedRoute({
    children,
}: {
    children: ReactElement | ReactElement[] | ReactNode | ReactNode[]
}) {
    const navigate = useNavigate()
    const { isLoading, isAuthenticated } = useUser()

    useEffect(() => {
        if (!isLoading && !isAuthenticated) navigate('/login')
    }, [isAuthenticated, isLoading, navigate])

    if (isLoading) return <Spinner />

    return <>{children}</>
}

export default ProtectedRoute
