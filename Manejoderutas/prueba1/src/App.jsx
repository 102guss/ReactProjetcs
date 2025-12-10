import { Routes, Route } from 'react-router-dom';
import Navbar from './NavBar';

import Home from './Home';

import About from './About';

import NotFound from './NotFound';

function App() {

  return (
    <> 
    <Navbar />

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="*" element={<NotFound />} />

    </Routes>
    </>

  );

}

export default App;