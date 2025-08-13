import Header from '../components/Header';
import Profile from '../components/Profile';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Profile />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
