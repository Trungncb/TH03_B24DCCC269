// Lightweight, tolerant performance reporter — avoids strict web-vitals typing issues
const reportWebVitals = (onPerfEntry?: (metric: any) => void) => {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    import('web-vitals')
      .then((wv: any) => {
        const { getCLS, getFID, getFCP, getLCP, getTTFB } = wv;
        if (typeof getCLS === 'function') getCLS(onPerfEntry);
        if (typeof getFID === 'function') getFID(onPerfEntry);
        if (typeof getFCP === 'function') getFCP(onPerfEntry);
        if (typeof getLCP === 'function') getLCP(onPerfEntry);
        if (typeof getTTFB === 'function') getTTFB(onPerfEntry);
      })
      .catch(() => {
        /* ignore web-vitals load errors */
      });
  }
};

export default reportWebVitals;
