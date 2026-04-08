import { BrowserRouter } from 'react-router-dom';
import App from "./App";
import { ThemeProvider } from './context';

export const AppProviders = () => {
    return (

        <BrowserRouter>
            <ThemeProvider>
                <App />
            </ThemeProvider>
        </BrowserRouter>
    )
};
