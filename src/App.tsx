import { Routes, Route } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { RandomPage } from '@/pages/RandomPage';
import { FilterPage } from '@/pages/FilterPage';
import { ResultsPage } from '@/pages/ResultsPage';
import { DetailPage } from '@/pages/DetailPage';
import { ForbiddenPage } from '@/pages/ForbiddenPage';
import { FavoritesPage } from '@/pages/FavoritesPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/random" element={<RandomPage />} />
      <Route path="/filter" element={<FilterPage />} />
      <Route path="/results" element={<ResultsPage />} />
      <Route path="/detail/:id" element={<DetailPage />} />
      <Route path="/forbidden" element={<ForbiddenPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
    </Routes>
  );
}

export default App;
