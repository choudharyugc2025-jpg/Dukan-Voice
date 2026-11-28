const path = require('path');
const express = require('express');
const cors = require('cors');
const config = require('./config');

const healthRoute = require('./routes/health');
const configRoute = require('./routes/config');
const voiceRoute = require('./routes/voice');
const transactionsRoute = require('./routes/transactions');
const customersRoute = require('./routes/customers');
const summaryRoute = require('./routes/summary');
const demoRoute = require('./routes/demo');

const app = express();

app.use(cors());
app.use(express.json());

// Serve static assets from public
app.use(express.static(path.join(__dirname, '..', 'public')));

// API Routes
app.use('/api/health', healthRoute);
app.use('/api/config', configRoute);
app.use('/api/voice', voiceRoute);
app.use('/api/transactions', transactionsRoute);
app.use('/api/customers', customersRoute);
app.use('/api/summary', summaryRoute);
app.use('/api/demo', demoRoute);

// Catch-all to serve index.html for SPA hash routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

if (require.main === module) {
  app.listen(config.port, config.host, () => {
    console.log(`[DukaanVoice] Server listening on http://${config.host}:${config.port}`);
  });
}

module.exports = app;
