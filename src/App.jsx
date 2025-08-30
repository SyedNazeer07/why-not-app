import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '@/Layout.jsx'; // Updated path
import Home from '@/pages/Home.jsx'; // Updated path
import Journal from '@/pages/Journal.jsx'; // Updated path
import MentalHealth from '@/pages/MentalHealth.jsx'; // Updated path
import Progress from '@/pages/Progress.jsx'; // Updated path
import Characters from '@/pages/Characters.jsx'; // Updated path

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/mental-health" element={<MentalHealth />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/characters" element={<Characters />} />
      </Route>
    </Routes>
  );
}

export default App;