import React from 'react';
import { Header } from './components/Header/Header';
import { ThemeProvider } from './services/ThemeProvider';
import { Main } from './components/Main/Main';

function App() {
  return (
    <ThemeProvider>
      <div className='App'>
        <Header />
        <Main />
      </div>
    </ThemeProvider>
  );
}

export default App;
