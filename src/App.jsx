import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';

import Home, { title as homeTitle } from './pages/Home.jsx';
import Programs, { title as programsTitle } from './pages/Programs.jsx';
import FindYourCircle, { title as circleTitle } from './pages/FindYourCircle.jsx';
import Events, { title as eventsTitle } from './pages/Events.jsx';
import SpeakerBooth, { title as boothTitle } from './pages/SpeakerBooth.jsx';
import Colleges, { title as collegesTitle } from './pages/Colleges.jsx';
import About, { title as aboutTitle } from './pages/About.jsx';
import Impact, { title as impactTitle } from './pages/Impact.jsx';
import StreakLadder, { title as ladderTitle } from './pages/StreakLadder.jsx';
import Partners, { title as partnersTitle } from './pages/Partners.jsx';
import Join, { title as joinTitle } from './pages/Join.jsx';
import Login, { title as loginTitle } from './pages/Login.jsx';
import Verify, { title as verifyTitle } from './pages/Verify.jsx';
import FAQ, { title as faqTitle } from './pages/FAQ.jsx';
import Contact, { title as contactTitle } from './pages/Contact.jsx';
import Privacy, { title as privacyTitle } from './pages/Privacy.jsx';
import Terms, { title as termsTitle } from './pages/Terms.jsx';

const routes = [
  { path: '/', Page: Home, title: homeTitle },
  { path: '/programs', Page: Programs, title: programsTitle },
  { path: '/find-your-circle', Page: FindYourCircle, title: circleTitle },
  { path: '/events', Page: Events, title: eventsTitle },
  { path: '/speaker-booth', Page: SpeakerBooth, title: boothTitle },
  { path: '/colleges', Page: Colleges, title: collegesTitle },
  { path: '/about', Page: About, title: aboutTitle },
  { path: '/impact', Page: Impact, title: impactTitle },
  { path: '/streak-ladder', Page: StreakLadder, title: ladderTitle },
  { path: '/partners', Page: Partners, title: partnersTitle },
  { path: '/join', Page: Join, title: joinTitle },
  { path: '/login', Page: Login, title: loginTitle },
  { path: '/verify', Page: Verify, title: verifyTitle },
  { path: '/faq', Page: FAQ, title: faqTitle },
  { path: '/contact', Page: Contact, title: contactTitle },
  { path: '/privacy', Page: Privacy, title: privacyTitle },
  { path: '/terms', Page: Terms, title: termsTitle },
];

function Titled({ title, children }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return children;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {routes.map(({ path, Page, title }) => (
          <Route key={path} path={path} element={<Titled title={title}><Page /></Titled>} />
        ))}
        <Route path="*" element={<Titled title={homeTitle}><Home /></Titled>} />
      </Routes>
    </>
  );
}
