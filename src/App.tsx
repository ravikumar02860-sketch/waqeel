/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  FileText, 
  Send, 
  User, 
  MapPin, 
  Calendar, 
  IndianRupee, 
  Languages, 
  Download, 
  Printer,
  AlertCircle,
  Loader2,
  Gavel,
  ShieldCheck,
  Info,
  CheckCircle2,
  ArrowRight,
  History,
  BookOpen
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateLegalNotice, NoticeData } from './services/gemini';
import { cn } from './lib/utils';

const CASE_TYPES = [
  "Cheque Bounce",
  "Money Recovery",
  "Property Dispute",
  "Divorce / Matrimonial",
  "Employment Dispute",
  "Consumer Complaint",
  "Defamation",
  "Other"
];

const LEGAL_TIPS = [
  {
    title: "Section 138 NI Act",
    content: "For cheque bounce, a legal notice must be sent within 30 days of receiving the memo from the bank."
  },
  {
    title: "Limitation Period",
    content: "Most money recovery suits have a limitation period of 3 years from the date the cause of action arises."
  },
  {
    title: "Proof of Service",
    content: "Always send legal notices via Registered Post AD or Speed Post to have valid proof of delivery."
  }
];

export default function App() {
  const [formData, setFormData] = useState<NoticeData>({
    senderName: '',
    senderAddress: '',
    opponentName: '',
    opponentAddress: '',
    caseType: 'Cheque Bounce',
    facts: '',
    amount: '',
    dateOfIncident: '',
    additionalNotes: '',
    language: 'English'
  });

  const [generatedNotice, setGeneratedNotice] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'draft' | 'preview'>('draft');
  const resultRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateLegalNotice(formData);
      setGeneratedNotice(result);
      setActiveTab('preview');
      if (window.innerWidth < 1024) {
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } catch (err) {
      setError("Failed to generate notice. Please try again.");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#f1f3f5] flex flex-col font-sans text-slate-900">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-3 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white shadow-lg">
              <Scale size={22} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 leading-none">NyayaDost</h1>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Legal Intelligence Unit</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <ShieldCheck size={14} className="text-emerald-500" />
              Verified Frameworks
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <CheckCircle2 size={14} className="text-emerald-500" />
              Indian Law Compliant
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <History size={20} />
            </button>
            <div className="h-6 w-px bg-slate-200 mx-1" />
            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition-all shadow-md active:scale-95">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-[1400px] mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar: Form & Tips */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <FileText size={16} className="text-slate-400" />
                Document Builder
              </h2>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-slate-200" />
                <div className="w-2 h-2 rounded-full bg-slate-200" />
                <div className="w-2 h-2 rounded-full bg-slate-200" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Section: Parties */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">01</div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Parties Involved</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="group">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1 mb-1 block group-focus-within:text-slate-900 transition-colors">Sender Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors" size={16} />
                      <input
                        required
                        name="senderName"
                        value={formData.senderName}
                        onChange={handleInputChange}
                        placeholder="Advocate or Client Name"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl input-focus text-sm font-medium"
                      />
                    </div>
                  </div>
                  
                  <div className="group">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1 mb-1 block group-focus-within:text-slate-900 transition-colors">Opponent Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors" size={16} />
                      <input
                        required
                        name="opponentName"
                        value={formData.opponentName}
                        onChange={handleInputChange}
                        placeholder="Noticee Name"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl input-focus text-sm font-medium"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section: Case Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">02</div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Case Particulars</h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2 group">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1 mb-1 block">Matter Type</label>
                    <div className="relative">
                      <Gavel className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                      <select
                        name="caseType"
                        value={formData.caseType}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl input-focus text-sm font-medium appearance-none"
                      >
                        {CASE_TYPES.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="group">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1 mb-1 block">Claim Amount</label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
                      <input
                        name="amount"
                        value={formData.amount}
                        onChange={handleInputChange}
                        placeholder="₹ 0.00"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl input-focus text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1 mb-1 block">Incident Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                      <input
                        type="date"
                        name="dateOfIncident"
                        value={formData.dateOfIncident}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl input-focus text-sm font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="text-[10px] font-bold text-slate-500 uppercase ml-1 mb-1 block">Factual Background</label>
                  <textarea
                    required
                    name="facts"
                    value={formData.facts}
                    onChange={handleInputChange}
                    placeholder="Provide a chronological sequence of events..."
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl input-focus text-sm font-medium resize-none"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isGenerating}
                  className={cn(
                    "w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-3 group",
                    isGenerating ? "bg-slate-400 cursor-not-allowed" : "bg-slate-900 hover:bg-slate-800 active:scale-[0.98]"
                  )}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Processing Legal Framework...
                    </>
                  ) : (
                    <>
                      Draft Professional Notice
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Legal Tips Sidebar */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl overflow-hidden relative">
            <div className="absolute top-[-20px] right-[-20px] opacity-10">
              <Scale size={120} />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={18} className="text-slate-400" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Legal Knowledge Base</h3>
            </div>
            <div className="space-y-4 relative z-10">
              {LEGAL_TIPS.map((tip, idx) => (
                <div key={idx} className="group cursor-default">
                  <h4 className="text-xs font-bold text-white mb-1 flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-slate-400" />
                    {tip.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                    {tip.content}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Updated for 2026</span>
              <button className="text-[10px] font-bold text-white hover:underline">View All Tips</button>
            </div>
          </div>
        </div>

        {/* Right Column: Preview & Output */}
        <div className="lg:col-span-8 flex flex-col min-h-[600px]" ref={resultRef}>
          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-slate-200/50 p-1 rounded-xl w-fit mb-6 self-center md:self-start">
            <button 
              onClick={() => setActiveTab('draft')}
              className={cn(
                "px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                activeTab === 'draft' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              Draft Info
            </button>
            <button 
              onClick={() => setActiveTab('preview')}
              disabled={!generatedNotice}
              className={cn(
                "px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                activeTab === 'preview' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700",
                !generatedNotice && "opacity-50 cursor-not-allowed"
              )}
            >
              Document Preview
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'draft' ? (
              <motion.div 
                key="draft-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                    <Info size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">Drafting Guidelines</h3>
                  <p className="text-sm text-slate-500 mt-2 max-w-xs mx-auto leading-relaxed">
                    Ensure all dates and amounts are accurate. AI will structure the notice based on the facts provided.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                    <ShieldCheck size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">Legal Validity</h3>
                  <p className="text-sm text-slate-500 mt-2 max-w-xs mx-auto leading-relaxed">
                    Generated notices follow the standard format used by advocates in Indian courts.
                  </p>
                </div>
                {!generatedNotice && (
                  <div className="md:col-span-2 bg-slate-900 rounded-2xl p-12 flex flex-col items-center justify-center text-center text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 opacity-50" />
                    <div className="relative z-10">
                      <Scale size={48} className="text-slate-500 mb-6 mx-auto" />
                      <h2 className="text-2xl font-bold mb-4">Ready to generate your notice?</h2>
                      <p className="text-slate-400 max-w-md mx-auto mb-8">
                        Our AI engine is trained on thousands of Indian legal precedents to provide you with the most accurate drafting.
                      </p>
                      <div className="flex items-center gap-4 justify-center">
                        <div className="flex -space-x-2">
                          {[1,2,3,4].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center text-[10px] font-bold">
                              {String.fromCharCode(64 + i)}
                            </div>
                          ))}
                        </div>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Trusted by 500+ users</span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="preview-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex-1 flex flex-col"
              >
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col h-full overflow-hidden">
                  {/* Document Toolbar */}
                  <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        <CheckCircle2 size={12} />
                        Draft Finalized
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">A4 Format • 1 Page</span>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={handlePrint}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-50 transition-all shadow-sm"
                      >
                        <Printer size={14} />
                        Print
                      </button>
                      <button 
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-all shadow-md"
                        onClick={() => {
                          const blob = new Blob([generatedNotice || ''], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `Legal_Notice_${formData.opponentName.replace(/\s+/g, '_')}.txt`;
                          a.click();
                        }}
                      >
                        <Download size={14} />
                        Export TXT
                      </button>
                    </div>
                  </div>
                  
                  {/* Document Content */}
                  <div className="flex-1 p-8 md:p-16 overflow-y-auto bg-slate-100/50 flex justify-center">
                    <div className="bg-white w-full max-w-[800px] min-h-[1000px] paper-shadow p-12 md:p-20 relative print:shadow-none print:p-0">
                      {/* Decorative Watermark for Preview */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
                        <Scale size={600} className="rotate-[-30deg]" />
                      </div>
                      
                      <div className="legal-document markdown-body relative z-10">
                        <ReactMarkdown>{generatedNotice || ''}</ReactMarkdown>
                      </div>

                      {/* Document Footer */}
                      <div className="mt-20 pt-8 border-t border-slate-100 flex items-center justify-between opacity-30 text-[10px] font-mono uppercase tracking-widest relative z-10">
                        <span>Generated via NyayaDost AI</span>
                        <span>Ref: {new Date().getTime().toString(36).toUpperCase()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Disclaimer Bar */}
                  <div className="p-4 bg-slate-900 text-white flex items-center gap-4">
                    <AlertCircle size={18} className="text-slate-400 shrink-0" />
                    <p className="text-[10px] font-medium leading-relaxed text-slate-300">
                      <span className="font-bold text-white uppercase mr-2">Legal Disclaimer:</span>
                      This document is a draft generated by artificial intelligence. It does not constitute formal legal advice. The accuracy of the notice depends on the input provided. Please consult with a registered advocate before serving this notice.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Global Footer */}
      <footer className="py-12 px-6 bg-white border-t border-slate-200 mt-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-900 rounded flex items-center justify-center text-white">
                <Scale size={18} />
              </div>
              <h2 className="text-lg font-extrabold tracking-tight">NyayaDost</h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md leading-relaxed">
              Empowering Indian citizens and legal professionals with AI-driven document drafting. Built with precision, guided by law.
            </p>
            <div className="flex gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 transition-colors cursor-pointer">
                  <div className="w-3 h-3 bg-current rounded-sm" />
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Legal Resources</h3>
            <ul className="space-y-2">
              {["NI Act Section 138", "Consumer Protection", "Property Laws", "Family Law"].map(item => (
                <li key={item}><a href="#" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Support</h3>
            <ul className="space-y-2">
              {["Contact Us", "Privacy Policy", "Terms of Service", "Disclaimer"].map(item => (
                <li key={item}><a href="#" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">© 2026 NyayaDost Intelligence. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">System Status: Operational</span>
          </div>
        </div>
      </footer>

      {/* Print Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body * { visibility: hidden; }
          .legal-document, .legal-document * { visibility: visible; }
          .legal-document { 
            position: absolute; 
            left: 0; 
            top: 0; 
            width: 100%;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
          }
          nav, footer, form, button, .lg\\:col-span-4, .bg-slate-200\\/50, .px-6.py-4.border-b { display: none !important; }
        }
      `}} />
    </div>
  );
}
