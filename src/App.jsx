import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './Components/Header/Header';
import Nav from './Components/Nav/Nav';
import Characters from './Pages/Characters/Characters';
import CharactersFilter from './Pages/CharactersFilter/CharactersFilter';
import CharacterDetails from './Pages/CharacterDetails/CharacterDetails';

function App() {
  return (
    <Router>
      <Header />
      <Nav />
      <Routes>
        <Route path="/" element={<Characters />} />
        <Route path="/characters-filter" element={<CharactersFilter />} />
        <Route path="/character/:id" element={<CharacterDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
