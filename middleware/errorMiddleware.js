// module.exports = function errorHandler(err, req, res, next) {
//     console.error(err); // Logging
//     res.status(500).json({ error: err.message || 'Internal Server Error' });
// };

const errorHandler = (err, req, res, next) => {
  console.error(err); // Logging
  res.status(500).json({ error: err.message || 'Internal Server Error' });
};

export default errorHandler;
