import React, { useEffect, useState } from 'react';
import { AboutSection, Header, Hero, QuotesSection, ReportCard, ReportModal } from './components/index.js';
import './style.css';

function App() {
  const [reports, setReports] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/reports.json`, {
          signal: controller.signal
        });
        if (!response.ok) throw new Error(`Falha ao carregar os relatos (${response.status})`);
        const data = await response.json();
        setReports(Array.isArray(data.reports) ? data.reports : []);
        setQuotes(Array.isArray(data.quotes) ? data.quotes : []);
      } catch (error) {
        if (error.name === 'AbortError') return;
        console.error('Não foi possível carregar os dados do projeto:', error);
        setLoadError(true);
      }
    }

    loadData();
    return () => controller.abort();
  }, []);

  return (
    <>
      <div className="page-shell">
        <Header />
        <main>
          <Hero />

          <section id="relatos" className="content-section">
            <div className="section-heading">
              <div>
                <p className="section-label">Relatos</p>
                <h2>Últimas produções</h2>
              </div>
              <span className="badge">Atualizações em constante movimento</span>
            </div>
            <div className="report-list" aria-live="polite">
              {reports.length > 0 ? reports.map((report) => (
                <ReportCard key={report.id} report={report} onSelect={setSelectedReport} />
              )) : (
                <p className="no-reports">
                  {loadError ? 'Não foi possível carregar os relatos.' : 'Carregando relatos…'}
                  {loadError && <><br /><strong>Por favor, tente novamente mais tarde.</strong></>}
                </p>
              )}
            </div>
          </section>

          <QuotesSection quotes={quotes} />
          <AboutSection />
        </main>
      </div>
      <ReportModal report={selectedReport} onClose={() => setSelectedReport(null)} />
    </>
  );
}

export default App;
