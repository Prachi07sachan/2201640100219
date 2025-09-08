export const getUrls = () => {
  const urls = localStorage.getItem('shortenedUrls');
  return urls ? JSON.parse(urls) : [];
};

export const saveUrl = (urlEntry) => {
  const urls = getUrls();
  const newUrls = [...urls, urlEntry];
  localStorage.setItem('shortenedUrls', JSON.stringify(newUrls));
};

export const updateUrl = (updatedUrlEntry) => {
  const urls = getUrls();
  const updatedUrls = urls.map(url =>
    url.shortcode === updatedUrlEntry.shortcode ? updatedUrlEntry : url
  );
  localStorage.setItem('shortenedUrls', JSON.stringify(updatedUrls));
};