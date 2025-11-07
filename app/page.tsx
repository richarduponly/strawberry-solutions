import {JSX} from "react";
import { LanguageProvider } from './LanguageContext'
import { ThemeProvider } from './ThemeContext'
import ClientHome from './ClientHome'

export default function Home(): JSX.Element {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <ClientHome />
            </LanguageProvider>
        </ThemeProvider>
    )
}