# Request Header Parser Microservice

This is my solution for the FreeCodeCamp "Request Header Parser Microservice" project from the Back End Development and APIs Certification.

## Features

- Extracts client IP address from request headers
- Detects preferred language from Accept-Language header
- Retrieves software information from User-Agent header
- Returns clean JSON response
- Interactive web interface for testing

## API Usage

### Endpoint
`GET /api/whoami`

### Response Format
```json
{
  "ipaddress": "159.20.14.100",
  "language": "en-US,en;q=0.5",
  "software": "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:50.0) Gecko/20100101 Firefox/50.0"
}