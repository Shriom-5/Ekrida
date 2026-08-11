import React, { useEffect, useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { fetchCertificates, generateCertificate } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { FileCheck, Download, Award, ShieldCheck, Sparkles } from 'lucide-react';

export default function CertificatesPage() {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const certRef = useRef();

  useEffect(() => {
    const loadCerts = async () => {
      try {
        const res = await fetchCertificates();
        setCertificates(res.data.certificates || []);
      } catch (err) {
        console.error('Failed loading certificates:', err);
      } finally {
        setLoading(false);
      }
    };
    loadCerts();
  }, []);

  const handleGenerateNew = async () => {
    try {
      const res = await generateCertificate({
        title: 'Full-Stack Gamified Mastery',
        category: 'Computer Science & Logic',
        score: 98,
      });
      showSuccess('🎉 Certificate generated!');
      setCertificates((prev) => [res.data.certificate, ...prev]);
    } catch (err) {
      showError('Failed generating certificate');
    }
  };

  const downloadPDF = async () => {
    if (!certRef.current) return;
    try {
      const canvas = await html2canvas(certRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'pt', 'a4');
      pdf.addImage(imgData, 'PNG', 20, 20, 800, 550);
      pdf.save(`Ekrida-Certificate-${user?.name}.pdf`);
      showSuccess('Certificate PDF downloaded!');
    } catch (err) {
      showError('Download error');
    }
  };

  const activeCert = certificates[0] || {
    title: 'Mastery of Gamified Learning',
    category: 'Computer Science & Logic',
    issueDate: new Date(),
    certificateCode: 'EKRIDA-CERT-DEMO2026',
    score: 95,
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
            <FileCheck className="w-7 h-7 text-cyan-400" />
            <span>Milestone Certificates</span>
          </h1>
          <p className="text-xs text-slate-400">Download officially verified learning certificates</p>
        </div>

        <button
          onClick={handleGenerateNew}
          className="px-4 py-2.5 rounded-xl font-bold text-xs bg-violet-600 hover:bg-violet-500 text-white shadow-lg flex items-center gap-2"
        >
          <Award className="w-4 h-4" />
          <span>Claim Milestone Cert</span>
        </button>
      </div>

      {/* Printable Certificate Template Card */}
      <div className="glass-panel p-4 rounded-3xl border border-slate-800 space-y-4">
        <div
          ref={certRef}
          className="p-8 sm:p-12 rounded-2xl bg-[#0B101D] border-4 border-violet-500/40 text-center space-y-6 relative overflow-hidden text-white"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-cyan-400" />
              <span className="font-black text-xl tracking-wider text-cyan-300">EKRIDA PLATFORM</span>
            </div>
            <span className="text-xs font-mono text-slate-400">ID: {activeCert.certificateCode}</span>
          </div>

          <div className="py-6 space-y-3">
            <span className="text-xs font-bold text-violet-400 uppercase tracking-widest block">
              CERTIFICATE OF EXCELLENCE
            </span>
            <h2 className="text-3xl font-black text-white font-heading">{user?.name}</h2>
            <p className="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
              has successfully passed the comprehensive assessment for <strong className="text-cyan-300">{activeCert.title}</strong> with an outstanding score of <strong className="text-emerald-400">{activeCert.score}%</strong>.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-400">
            <span>Date: {new Date(activeCert.issueDate).toLocaleDateString()}</span>
            <span className="font-extrabold text-violet-400">Ekrida Academic Seal</span>
          </div>
        </div>

        <button
          onClick={downloadPDF}
          className="w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Download High-Res PDF Certificate</span>
        </button>
      </div>
    </div>
  );
}
