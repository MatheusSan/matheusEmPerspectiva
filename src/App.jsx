import React, { useEffect, useState } from 'react';
import { AboutSection, Header, Hero, QuotesSection, ReportCard, ReportModal } from './components/index.js';
import quotesData from './components/QuotesSection/quotes.json';
import { getReports } from './firebase.js';
import './style.css';

function App() {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('theme');
    return savedTheme === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  function handleSelectReport(report) {
    window.history.replaceState(null, '', `#${encodeURIComponent(report.id)}`);
    setSelectedReport(report);
  }

  function handleCloseReport() {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    setSelectedReport(null);
  }

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const data = await getReports();
        if (!active) return;
        setReports(data);

        if (data.length > 0) {
          const hash = window.location.hash.slice(1);
          const reportFromHash = data.find((report) => report.id === hash);
          if (reportFromHash) {
            setSelectedReport(reportFromHash);
          }
        }
      } catch (error) {
        if (!active) return;
        console.error('Não foi possível carregar os dados do projeto:', error);
        setLoadError(true);
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <div className="page-shell">
        <Header theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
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
                <ReportCard key={report.id} report={report} onSelect={handleSelectReport} />
              )) : (
                <p className="no-reports">
                  {loadError ? 'Não foi possível carregar os relatos.' : 'Carregando relatos…'}
                  {loadError && <><br /><strong>Por favor, tente novamente mais tarde.</strong></>}
                </p>
              )}
            </div>
          </section>

          <QuotesSection quotes={quotesData.quotes} />
          <AboutSection />
        </main>
      </div>
      <ReportModal report={selectedReport} onClose={handleCloseReport} />
    </>
  );
}

export default App;
