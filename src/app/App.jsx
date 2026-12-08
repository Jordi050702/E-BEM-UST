import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../features/auth/AuthContext';
import MainLayout from '../components/layout/MainLayout';
import HomePage from '../pages/home/HomePage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import CampusPortalPage from '../pages/campus-portal/CampusPortalPage';
import ModuleStatusPage from '../pages/module-placeholder/ModuleStatusPage';
import { canAccessAdmin } from '../features/permissions/rbac';
import { LoadingState } from '../components/feedback/StateViews';

function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingState message="Memeriksa hak akses..." />;
  if (!canAccessAdmin(user)) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/portal-kampus" element={<CampusPortalPage />} />
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboardPage />
                </AdminRoute>
              }
            />
            <Route
              path="/layanan"
              element={
                <ModuleStatusPage
                  title="Layanan Mahasiswa"
                  phase="Fase 3 (MVP)"
                  description="Helpdesk tiket, aspirasi & pengaduan, pengajuan surat, informasi akademik, beasiswa, FAQ, dan survei akan dibangun pada Fase 3."
                />
              }
            />
            <Route
              path="/internal"
              element={
                <ModuleStatusPage
                  title="Internal Hub BEM"
                  phase="Fase 4"
                  description="Struktur organisasi, program kerja, manajemen tugas, rapat & notulensi, administrasi surat, keuangan, inventaris, dan arsip."
                />
              }
            />
            <Route
              path="/karir"
              element={
                <ModuleStatusPage
                  title="Pusat Karir & Smart Internship Finder"
                  phase="Fase 5"
                  description="Lowongan kerja, magang, beasiswa karier, kompetisi, sertifikasi, dan direktori alumni untuk seluruh 4 program studi."
                />
              }
            />
            <Route
              path="/event"
              element={
                <ModuleStatusPage
                  title="Event Center"
                  phase="Fase 3 &amp; Fase 5"
                  description="Kalender kegiatan, pendaftaran berkuota, QR check-in absensi, dan e-sertifikat."
                />
              }
            />
            <Route
              path="/apresiasi"
              element={
                <ModuleStatusPage
                  title="Sistem Apresiasi"
                  phase="Fase 6"
                  description="Pengajuan dan verifikasi prestasi mahasiswa Fakultas Teknik UST."
                />
              }
            />
            <Route
              path="/etalase"
              element={
                <ModuleStatusPage
                  title="Etalase Teknik"
                  phase="Fase 6"
                  description="Galeri karya, inovasi, dan proyek mahasiswa dari 4 program studi."
                />
              }
            />
            <Route
              path="/student-center"
              element={
                <ModuleStatusPage
                  title="Engineering Student Center"
                  phase="Fase 6"
                  description="Materi belajar, tutorial software teknik, panduan laboratorium, dan tugas akhir."
                />
              }
            />
            <Route
              path="/informasi"
              element={
                <ModuleStatusPage
                  title="Pusat Informasi"
                  phase="Fase 3 (MVP)"
                  description="Berita, pengumuman resmi, informasi fakultas, dan program studi."
                />
              }
            />
            <Route
              path="/asisten"
              element={
                <ModuleStatusPage
                  title="Asisten Digital BEM"
                  phase="Fase 6"
                  description="Asisten FAQ berbasis data resmi portal untuk membantu mahasiswa menemukan layanan."
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  );
}
