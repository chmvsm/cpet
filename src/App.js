import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PetGrid from './components/PetGrid';
import DonationStats from './components/DonationStats';
import RescueStories from './components/RescueStories';
import AIMatcher from './components/AIMatcher';
import ActivityFeed from './components/ActivityFeed';
import HelpAssistant from './components/HelpAssistant';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <main style={{ padding: '0 40px' }}>
        <PetGrid />
        <DonationStats />
      </main>
      <RescueStories />
      <main style={{ padding: '0 40px' }}>
        <AIMatcher />
      </main>
      <Footer />
      <ActivityFeed />
      <HelpAssistant />
    </div>
  );
}

export default App;
