require('https').get('https://api.neon.tech', res => {
  console.log('HTTP:', res.statusCode);
}).on('error', err => {
  console.error('ERROR:', err.code, err.message);
});
