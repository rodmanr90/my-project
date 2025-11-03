const express = require('express');
const cfg = require('./config');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// endpoint that (dangerously) echoes back config values — for demo only
app.get('/debug-secrets', (req, res) => {
  // NOTE: This endpoint intentionally leaks secrets for detection testing.
  // In production you would NEVER expose this.
  res.json({
    cloudKey: cfg.CLOUD_API_KEY,
    awsKey: cfg.AWS_ACCESS_KEY_ID,
    dbUrl: cfg.DATABASE_URL,
    oauthSecret: cfg.OAUTH_CLIENT_SECRET,
    jwt: cfg.JWT_SECRET
  });
});

app.listen(port, () => {
  console.log(`Demo app running at http://localhost:${port}`);
});
