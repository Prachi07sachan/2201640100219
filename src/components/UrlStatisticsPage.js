import React, { useState, useEffect } from 'react';
import { getUrls } from '../utils/localStorage';

const UrlStatisticsPage = () => {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    setUrls(getUrls());
  }, []);

  const getSourceFromReferrer = (referrer) => {
    if (referrer.includes('creation')) return 'Short URL Creation Page';
    if (referrer.includes('stats')) return 'Statistics Page';
    return 'External Link / Direct Access';
  };

  return (
    <div>
      <h1>URL Statistics</h1>
      {urls.length > 0 ? (
        urls.map((url) => (
          <div key={url.shortcode} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <p><strong>Shortened URL:</strong> <a href={`/${url.shortcode}?source=stats`} target="_blank" rel="noopener noreferrer">http://localhost:3000/{url.shortcode}</a></p>
            <p><strong>Original URL:</strong> {url.originalUrl}</p>
            <p><strong>Created:</strong> {new Date(url.creationDate).toLocaleString()}</p>
            <p><strong>Expires:</strong> {new Date(url.expiryDate).toLocaleString()}</p>
            <p><strong>Total Clicks:</strong> {url.clickCount}</p>
            <h3>Detailed Clicks:</h3>
            {url.clicks.length > 0 ? (
              <ul>
                {url.clicks.map((click, index) => (
                  <li key={index}>
                    Timestamp: {new Date(click.timestamp).toLocaleString()} |
                    Source: {getSourceFromReferrer(click.source)} |
                    Location: {click.geo}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No clicks yet.</p>
            )}
          </div>
        ))
      ) : (
        <p>No shortened URLs found.</p>
      )}
    </div>
  );
};

export default UrlStatisticsPage;