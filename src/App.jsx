import {BrowserRouter, Routes, Route} from 'react-router'

import CreateTravelDiaryPage from './pages/CreateTravelDiaryPage';
import TravelDiaryOverviewPage from './pages/TravelDiaryOverviewPage'

function App() {

  return (
    <>
    <h1 className="app-title">Travel Diary</h1>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TravelDiaryOverviewPage />} />
        <Route path="/add-travel" element={<CreateTravelDiaryPage />} />
      </Routes>
    </BrowserRouter>
    </>

  );
};

export default App;
