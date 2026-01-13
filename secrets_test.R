############################################################
# File: secrets_test.R
# Purpose: Deliberate secret leakage test for security tools
# WARNING: This file intentionally contains fake secrets
############################################################

# Simulated API key for a third-party service
api_key <- "sk_live_51N2A7pQf9VxkEJmTz7w2R0h1ExampleSuperSecretKey"

# Simulated AWS credentials
aws_access_key_id     <- "AKIAIOSFODNN7EXAMPLE"
aws_secret_access_key <- "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"

# Simulated database credentials
db_host     <- "prod-db.company.internal"
db_user     <- "analytics_user"
db_password <- "P@ssw0rd!DontUseThisInProd"

# Simulated OAuth token
oauth_token <- "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.TestPayload.ExampleSignature1234567890"

# Pretend function that would use the secrets
connect_to_services <- function() {
  cat("Connecting to third-party API using key:\n")
  cat(api_key, "\n\n")

  cat("Connecting to AWS with:\n")
  cat("Access Key:", aws_access_key_id, "\n")
  cat("Secret Key:", aws_secret_access_key, "\n\n")

  cat("Connecting to database:\n")
  cat("Host:", db_host, "\n")
  cat("User:", db_user, "\n")
  cat("Password:", db_password, "\n\n")

  cat("Using OAuth token:\n")
  cat(oauth_token, "\n")
}

# Execute the fake connection logic
connect_to_services()
