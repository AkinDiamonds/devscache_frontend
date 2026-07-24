
import './App.css'
import Home from './pages/Home'
import {BrowserRouter as Router,Routes, Route} from 'react-router-dom';
import ChallengePage from './pages/ChallengePage';
import Layout from './pages/Layout';

function App() {

  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/challenges" element ={<ChallengePage />} />
        
        </Route>
      </Routes>
    </Router>
  )
}

export default App
