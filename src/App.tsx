import { Routes, Route } from 'react-router-dom';
import QuestionsResult from './components/QuestionsResult';
import Home from './Home';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/results" element={<QuestionsResult />} />
    </Routes>
  );
}

export default App;
