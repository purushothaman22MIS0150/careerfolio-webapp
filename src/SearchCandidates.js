import React, { useState } from 'react';

const FUNCTION_URL = 'https://careerfolio-functions-h0hac3bvgfbxbpfc.centralus-01.azurewebsites.net/api/SearchProxy';

function SearchCandidates() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${FUNCTION_URL}?q=${encodeURIComponent(query)}`);
      const data = await response.json();

      let allCandidates = [];
      if (data.value && data.value.length > 0 && data.value[0].content) {
        allCandidates = JSON.parse(data.value[0].content);
      }

      const q = query.toLowerCase();
      const filtered = allCandidates.filter(
        (c) =>
          (c.skills && c.skills.toLowerCase().includes(q)) ||
          (c.projectTitles && c.projectTitles.toLowerCase().includes(q)) ||
          (c.projectDescriptions && c.projectDescriptions.toLowerCase().includes(q))
      );

      setResults(filtered);
    } catch (err) {
      console.error('Search failed:', err);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>CareerFolio — Recruiter Search</h1>
      <p>Search candidates by skill or project keyword (e.g. React, Python, Azure)</p>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter a skill or keyword..."
        style={{ padding: '0.5rem', width: '300px', marginRight: '1rem' }}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
      <button onClick={handleSearch} style={{ padding: '0.5rem 1rem' }}>
        Search
      </button>

      {loading && <p>Searching...</p>}

      <div style={{ marginTop: '2rem' }}>
        {results.map((c, idx) => (
          <div
            key={idx}
            style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '1rem',
              marginBottom: '1rem',
            }}
          >
            <h3>{c.fullName}</h3>
            <p><strong>Email:</strong> {c.email}</p>
            <p><strong>Skills:</strong> {c.skills}</p>
            <p><strong>Projects:</strong> {c.projectTitles}</p>
            <p style={{ color: '#555' }}>{c.projectDescriptions}</p>
          </div>
        ))}
        {!loading && results.length === 0 && query && <p>No results found.</p>}
      </div>
    </div>
  );
}

export default SearchCandidates;