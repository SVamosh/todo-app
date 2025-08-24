
import React, { useState, useEffect, createContext, Dispatch } from 'react';

interface MyContextType {
    theme: string;
    setTheme: Dispatch<React.SetStateAction<string>>;
}

export const ThemeContext = createContext<MyContextType>({
    theme: '',
    setTheme: () => {}, 
});

export const ThemeProvider = ({children}: any) => {
    const [theme, setTheme] = useState<string>('light');

    useEffect(() => {
        const app = document.querySelector('.App');
        if (app !== null) {
            if (theme === 'dark') {
                app.classList.remove('light');
                app.classList.add('dark');
            } else if (theme === 'light') {
                app.classList.remove('dark');
                app.classList.add('light');
            }
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value = {{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}