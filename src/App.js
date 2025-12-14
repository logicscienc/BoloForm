import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Workplace from './pages/Workplace';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/workplace" element={<Workplace />} />
      </Routes>
    </Router>
  );
}

export default App;

