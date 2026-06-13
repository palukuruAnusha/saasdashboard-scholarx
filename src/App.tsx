import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Platform from './pages/Platform';
import Pricing from './pages/Pricing';
import Customers from './pages/Customers';
import Resources from './pages/Resources';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/platform" element={<Platform />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/resources" element={<Resources />} />
    </Routes>
  );
}

export default App;
