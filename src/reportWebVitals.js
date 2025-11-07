// Performance monitoring utility
const reportWebVitals = (onPerfEntry) => {
  console.log('reportWebVitals');
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    }).catch((error) => {
      console.warn('Failed to load web-vitals:', error);
    });
    console.log('reportWebVitals');
  }
  console.log('reportWebVitals');
};

export default reportWebVitals;
