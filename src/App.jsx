import { Toaster } from '@/components/ui/toaster';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClientInstance } from '@/lib/query-client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import Layout from './components/Layout';
import Home from './pages/Home';
import MedicineDetail from './pages/MedicineDetail';
import MedicineScan from './pages/MedicineScan';
import InteractionChecker from './pages/InteractionChecker';
import DosageCalculator from './pages/DosageCalculator';
import Favorites from './pages/Favorites';

function App() {
  return (
    <QueryClientProvider client={queryClientInstance}>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/medicine/:id" element={<MedicineDetail />} />
            <Route path="/scan" element={<MedicineScan />} />
            <Route path="/interactions" element={<InteractionChecker />} />
            <Route path="/dosage" element={<DosageCalculator />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </Router>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
