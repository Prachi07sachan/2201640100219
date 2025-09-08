import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUrls, updateUrl } from '../utils/localStorage';
import loggingMiddleware from '../utils/loggingMiddleware';

const RedirectComponent = () => {
  const { shortcode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const urls = getUrls();
    const urlEntry = urls.find(url => url.shortcode === shortcode);

    if (urlEntry) {
      const now = new Date();
      const expiry = new Date(urlEntry.expiryDate);

      if (now < expiry) {
        // Track click
        const referrer = document.referrer;
        const clickSource = window.location.search.includes('source=stats') ? 'statistics_page' : 'external_link';

        // This is a simplified location lookup. A real-world app would use a service.
        const getLocation = () => {
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              (position) => {
                loggingMiddleware.log(`Click from coordinates: ${position.coords.latitude}, ${position.coords.longitude}`);
              },
              (error) => {
                loggingMiddleware.error('Geolocation failed: ' + error.message);
              }
            );
          }
          return "Unknown Location";
        };

        const newClick = {
          timestamp: now.toISOString(),
          source: clickSource,
          geo: getLocation()
        };

        const updatedUrlEntry = {
          ...urlEntry,
          clickCount: urlEntry.clickCount + 1,
          clicks: [...urlEntry.clicks, newClick],
        };

        updateUrl(updatedUrlEntry);
        loggingMiddleware.log(`Redirecting to: ${urlEntry.originalUrl}`);
        window.location.replace(urlEntry.originalUrl);

      } else {
        loggingMiddleware.error(`URL expired: ${shortcode}`);
        navigate('/'); // Redirect to home if expired
        alert('This URL has expired.');
      }
    } else {
      loggingMiddleware.error(`URL not found: ${shortcode}`);
      navigate('/'); // Redirect to home if not found
      alert('This URL does not exist.');
    }
  }, [shortcode, navigate]);

  return <div>Redirecting...</div>;
};

export default RedirectComponent;