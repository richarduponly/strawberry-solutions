import {JSX} from "react";
import { LanguageProvider } from './LanguageContext'
import ClientHome from './ClientHome'

export default function Home(): JSX.Element {
    return (
        <LanguageProvider>
            <ClientHome />
        </LanguageProvider>
    )
}