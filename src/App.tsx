import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { CourseProvider } from './context/CourseContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { TopicsMapPage } from './pages/TopicsMapPage';
import { TopicWorkspacePage } from './pages/TopicWorkspacePage';
import { GamesArenaPage } from './pages/GamesArenaPage';
import { TeacherRoomPage } from './pages/TeacherRoomPage';
import { ResultsPage } from './pages/ResultsPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CourseProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/map" element={<TopicsMapPage />} />
              <Route path="/topic/:topicId" element={<TopicWorkspacePage />} />
              <Route path="/arena" element={<GamesArenaPage />} />
              <Route path="/teacher" element={<TeacherRoomPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </CourseProvider>
    </MotionConfig>
  );
}
