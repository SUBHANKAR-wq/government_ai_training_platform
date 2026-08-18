import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { Dashboard } from './pages/Dashboard';
import { CommunicationModule } from './pages/modules/CommunicationModule';
import { SummaryModule } from './pages/modules/SummaryModule';
import { GrievanceModule } from './pages/modules/GrievanceModule';
import { AnalysisModule } from './pages/modules/AnalysisModule';
import { TrainingGuide } from './pages/TrainingGuide';
import { ResponsibleAI } from './pages/ResponsibleAI';
import { About } from './pages/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="communication" element={<CommunicationModule />} />
        <Route path="summary" element={<SummaryModule />} />
        <Route path="grievance" element={<GrievanceModule />} />
        <Route path="analysis" element={<AnalysisModule />} />
        <Route path="training-guide" element={<TrainingGuide />} />
        <Route path="responsible-ai" element={<ResponsibleAI />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;
