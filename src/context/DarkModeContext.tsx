import { createContext, ReactNode, useContext, useEffect } from 'react'
import { useLocalStorageState } from '../hooks/useLocalStorageState.ts'

const DarkModeContext = createContext({
    isDarkMode: true,
    toggleDarkMode: () => null,
})

export function DarkModeProvider({ children }: { children: ReactNode }) {
    const [isDarkMode, setIsDarkMode] = useLocalStorageState(
        window.matchMedia('(prefers-color-scheme: dark)').matches,
        'isDarkMode'
    )

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark-mode')
            document.documentElement.classList.remove('light-mode')
        } else {
            document.documentElement.classList.add('light-mode')
            document.documentElement.classList.remove('dark-mode')
        }
    }, [isDarkMode])

    const toggleDarkMode = () => setIsDarkMode(!isDarkMode)

    return (
        <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
            {children}
        </DarkModeContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDarkMode() {
    const context = useContext(DarkModeContext)

    if (!context)
        throw new Error('DarkModeContext was used outside DarkModeProvider')

    return context
}
