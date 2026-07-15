import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { RaceListPage } from '@/pages/RaceListPage';
import { RaceDetailPage } from '@/pages/RaceDetailPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/races" element={<RaceListPage />} />
      <Route path="/races/:raceId" element={<RaceDetailPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
);
