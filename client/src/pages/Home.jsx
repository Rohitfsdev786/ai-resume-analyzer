import { useState } from 'react';
import api from '../api.js';
import Report from '../Report.jsx';

export default function Home() {
  const [file, setFile] = useState(null);
  const [role, setRole] = useState('Full Stack Web Developer');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function analyze(e) {
    e.preventDefault();
    if (!file) return setError('Please select a PDF file first.');
    setError(''); setResult(null); setLoading(true);
    const form = new FormData();
    form.append('resume', file);
    form.append('role', role);
    try {
      const { data } = await api.post('/analyze', form);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="hero">
        <div>
          <h1>Resume analysis with AI</h1>
          <p>Upload your resume and find out how well it matches your target job role.</p>
          <a className="btn" href="#analyzer">Check your score</a>
        </div>
        <img src="/resume-scan.svg" alt="Resume being scanned and scored" />
      </section>

      <section className="services">
        <h2>What this website does</h2>
        <ul>
          <li><h3>Resume score</h3><p>Get an AI score out of 100 for your target role.</p></li>
          <li><h3>Skill analysis</h3><p>See the skills your resume shows and the ones it is missing.</p></li>
          <li><h3>Improvement tips</h3><p>Receive clear suggestions to strengthen your resume.</p></li>
        </ul>
      </section>

      <form id="analyzer" className="card" onSubmit={analyze}>
        <label>Target job role
          <input value={role} onChange={(e) => setRole(e.target.value)} />
        </label>
        <label>Resume (PDF, max 2 MB)
          <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
        </label>
        <button disabled={loading}>{loading ? 'Analyzing your resume...' : 'Analyze resume'}</button>
        {error && <p className="error" role="alert">{error}</p>}
      </form>
      {result && <Report data={result} />}
    </>
  );
}
