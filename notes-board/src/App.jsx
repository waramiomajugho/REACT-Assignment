import Header from './components/Header';
import NotesBoard from './components/NotesBoard';
import Footer from './components/Footer';

function App() {
  const schoolName = 'Delta Excellence College';
  const year = 2026;

  return (
    <div className="app-container">
      <Header schoolName={schoolName} />
      <NotesBoard />
      <Footer schoolName={schoolName} year={year} />
    </div>
  );
}

export default App;