import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { BackToTop } from './components/common/Feedback/Feedback';
import ErrorBoundary from './components/common/ErrorBoundary';

function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ErrorBoundary>
        <AppRoutes />
      </ErrorBoundary>
      <BackToTop />
    </BrowserRouter>
  );
}

export default App;
