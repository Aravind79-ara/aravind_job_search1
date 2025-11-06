

import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Companies from './components/Companies';
import Spendings from './components/Spendings';
import Cards from './components/Cards';
import Insights from './components/Insights';
import Footer from './components/Footer';
import Jobse from './components/Jobse';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Stats />
      <Companies />
      <Spendings />
      <Cards />
      <Insights />
      <Jobse />
      <Footer />
    </div>
  );
}

export default App;
