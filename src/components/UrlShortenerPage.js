import React, { useState } from 'react';
import { nanoid } from 'nanoid';
import { saveUrl } from '../utils/localStorage';
import loggingMiddleware from '../utils/loggingMiddleware';

const UrlShortenerPage = () => {
  const [urls, setUrls] = useState(Array(5).fill({ longUrl: '', validity: '', shortcode: '' }));
  const [results, setResults] = useState([]);

  const handleInputChange = (e, index, field) => {
    const newUrls = [...urls];
    newUrls[index][field] = e.target.value;
    setUrls(newUrls);
  };

  const handleShorten = () => {
    const shortenedResults = [];
    urls.forEach((url, index) => {
      if (url.longUrl) {
        const shortcode = url.shortcode || nanoid(7);
        const validityMinutes = parseInt(url.validity, 10) || 30;
        const now = new Date();
        const expiryDate = new Date(now.getTime() + validityMinutes * 60000);

        const newUrlEntry = {
          shortcode,
          originalUrl: url.longUrl,
          creationDate: now.toISOString(),
          expiryDate: expiryDate.toISOString(),
          clickCount: 0,
          clicks: []
        };

        saveUrl(newUrlEntry);
        shortenedResults.push(newUrlEntry);
        loggingMiddleware.log(`URL shortened: ${url.longUrl} -> ${shortcode}`);
      }
    });
    setResults(shortenedResults);
  };

  return (
    <div>
      <h1>URL Shortener</h1>
      {urls.map((url, index) => (
        <div key={index} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
          <h3>URL #{index + 1}</h3>
          <input
            type="text"
            placeholder="Enter long URL"
            value={url.longUrl}
            onChange={(e) => handleInputChange(e, index, 'longUrl')}
          />
          <input
            type="number"
            placeholder="Validity (minutes, default 30)"
            value={url.validity}
            onChange={(e) => handleInputChange(e, index, 'validity')}
          />
          <input
            type="text"
            placeholder="Custom shortcode (optional)"
            value={url.shortcode}
            onChange={(e) => handleInputChange(e, index, 'shortcode')}
          />
        </div>
      ))}
      <button onClick={handleShorten}>Shorten URLs</button>

      {results.length > 0 && (
        <div>
          <h2>Results</h2>
          {results.map((result, index) => (
            <div key={index}>
              <p>Original: {result.originalUrl}</p>
              <p>Shortened: <a href={`/${result.shortcode}`} target="_blank" rel="noopener noreferrer">http://localhost:3000/{result.shortcode}</a></p>
              <p>Expires: {new Date(result.expiryDate).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


export default UrlShortenerPage;