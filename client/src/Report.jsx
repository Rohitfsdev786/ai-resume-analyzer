const sections = [
  ['skills', 'Skills identified'],
  ['strengths', 'Key strengths'],
  ['missingSkills', 'Missing skills'],
  ['suggestions', 'Improvement suggestions'],
];

export default function Report({ data }) {
  const color = data.score >= 75 ? '#177e5b' : data.score >= 50 ? '#b7791f' : '#c0392b';
  return (
    <section className="card">
      <h2 style={{ color }}>{data.score}/100</h2>
      <meter min="0" max="100" value={data.score} aria-label="Resume score" />
      <p>{data.summary}</p>
      {sections.map(([key, title]) => (
        <div key={key}>
          <h3>{title}</h3>
          <ul className={key === 'skills' ? 'chips' : ''}>
            {data[key].map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
      ))}
    </section>
  );
}
