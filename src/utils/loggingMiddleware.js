const loggingMiddleware = {
  log: (message, type = 'info') => {
    console.log(`[${type.toUpperCase()}] ${new Date().toISOString()}: ${message}`);
  },
  error: (message) => loggingMiddleware.log(message, 'error'),
};

export default loggingMiddleware;