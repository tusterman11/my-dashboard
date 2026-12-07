import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ListPage from './pages/ListPage.jsx';
import { Routes, Route } from 'react-router-dom';
import NotFoundPage from './pages/NotFoundPage.jsx';
import NewSong from './pages/NewSong.jsx';
import EditAlbum from './pages/EditAlbum.jsx';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-background"
      >
        Jump to content
      </a>
      <Header />
      <main
        id="content"
        className="grid flex-1 grid-cols-1 gap-4 bg-background p-4
          md:grid-cols-2 md:gap-6 md:p-6
          xl:grid-cols-[15rem_1fr_1fr] xl:p-8"
      >
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/lista" element={<ListPage />} />
          <Route path="/novo" element={<NewSong />} />
          <Route path="/editar/:id" element={<EditAlbum />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
