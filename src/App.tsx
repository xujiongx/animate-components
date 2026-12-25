import { BrowserRouter } from 'react-router-dom';
import { Background, Cursor } from 'animal-island-ui';
import { AppRouter } from './app/router';
import { ArchiveProvider } from './store/archive-context';

export default function App() {
    return (
        <Cursor>
            <ArchiveProvider>
                <Background type="default" className="app-bg">
                    <BrowserRouter>
                        <AppRouter />
                    </BrowserRouter>
                </Background>
            </ArchiveProvider>
        </Cursor>
    );
}
