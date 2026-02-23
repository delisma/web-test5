import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage';
import { Navigation } from './pages/Navigation';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigation />} />
        <Route path="/:id" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

