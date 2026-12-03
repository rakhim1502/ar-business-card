import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import ARExperience from './pages/ARExperience';
import QRPage from './pages/QRPage';
import ProfilePage from './pages/ProfilePage';
import TargetCompiler from './pages/TargetCompiler';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ar" element={<ARExperience />} />
        <Route path="/qr" element={<QRPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/target-compiler" element={<TargetCompiler />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
