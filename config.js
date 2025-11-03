module.exports = {
  // API key (looks like a cloud provider key)
  CLOUD_API_KEY: "CLOUD-FAKE-API-KEY-1234567890-FAKE",

  // AWS-like fake access key + secret
  AWS_ACCESS_KEY_ID: "AKIAFAKEEXAMPLE12345",
  AWS_SECRET_ACCESS_KEY: "fakeAwsSecretKey1234567890exampleFAKE",

  // Database connection string (Postgres example)
  DATABASE_URL: "postgres://dbuser:SuperSecretPassword123!@db.example.com:5432/testdb",

  // OAuth client id / secret (fake)
  OAUTH_CLIENT_ID: "fake-client-id-987654321",
  OAUTH_CLIENT_SECRET: "fake-client-secret-abcdefg",

  // JWT signing key (fake)
  JWT_SECRET: "this_is_a_hardcoded_jwt_secret_for_testing_only",

  // An example private key (obviously fake / truncated)
  PRIVATE_KEY: `
-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEAFAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKE
FAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKE
-----END RSA PRIVATE KEY-----
`
};
