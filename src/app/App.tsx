import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { RaceListPage } from '@/pages/RaceListPage';
import { RaceDetailPage } from '@/pages/RaceDetailPage';
import { BetTypePage } from '@/pages/BetTypePage';
import { HorseSelectPage } from '@/pages/HorseSelectPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/races" element={<RaceListPage />} />
      <Route path="/races/:raceId" element={<RaceDetailPage />} />
      <Route path="/races/:raceId/bet/type" element={<BetTypePage />} />
      <Route path="/races/:raceId/bet/horses" element={<HorseSelectPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
);
