export const notFound = (req, res) =>
  res.status(404).json({ message: 'Route not found' });

export const errorHandler = (err, req, res, next) => {
  // eslint-disable-line no-unused-vars
  const status = err.status || 500;
  const message = err.message || 'Internal server error';
  return res.status(status).json({ message });
};

