
import './App.css'
import ChallengeList from './components/ChallengeList';
import Home from './pages/Home'
import {BrowserRouter as Router,Routes, Route} from 'react-router-dom';
import Layout from './pages/Layout';

function App() {

  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/challenges" element ={<ChallengeList />} />
        
        </Route>
      </Routes>
    </Router>
  )
}

export default App
