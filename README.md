# API Testing with Mocha, Chai & Supertest

REST API test automation built with **Mocha** (test runner), **Chai** (assertions), and **Supertest** (HTTP requests). The suite tests the booking API of [Restful-Booker](https://restful-booker.herokuapp.com), a public API made for practicing API testing.

## Tech Stack

- [Mocha](https://mochajs.org/) as the test runner
- [Chai](https://www.chaijs.com/) for assertions
- [Supertest](https://github.com/ladjs/supertest) for HTTP requests
- Node.js

## Highlights

- **Clear test structure:** tests are grouped with `describe` and `it`, one scenario per test.
- **Assertions on status code, response body, and schema fields** for each endpoint.
- **Centralized configuration:** base URL and shared settings live in `config/config.js`, not inside the tests.
- **Simple to run:** one command runs the whole suite.

## Project Structure

```
.
├── config/
│   └── config.js            # Base URL and shared settings
├── tests/
│   └── booking.test.js      # Booking API tests
├── package.json
└── README.md
```

## Test Scenarios

| Endpoint | Scenario | Type |
|---|---|---|
| `POST /booking` | Create a booking with valid data and verify the response | Positive |
| `GET /booking/{id}` | Get the booking that was just created and verify its fields | Positive |
| `PUT /booking/{id}` | Update a booking and verify the changes | Positive |
| `DELETE /booking/{id}` | Delete a booking and verify it can no longer be found | Positive |

> Adjust this table to match the tests in `booking.test.js`.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- Git

### Install

```bash
git clone https://github.com/syolandita/Portfolio_API-Test-Mocha-Chai.git
cd Portfolio_API-Test-Mocha-Chai
npm install
```

### Run the tests

```bash
npm test                                  # run all tests
npx mocha tests/booking.test.js           # run a single file
npx mocha --grep "create"                 # run tests whose name contains "create"
```

## Example

```js
const request = require('supertest');
const { expect } = require('chai');

describe('Booking API', () => {
  it('should return 200 when getting all bookings', async () => {
    const res = await request('https://restful-booker.herokuapp.com').get('/booking');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });
});
```

## What I Practiced

- Writing API tests with Mocha, Chai, and Supertest
- Verifying status codes, response bodies, and data consistency across create, read, update, and delete
- Keeping configuration separate from test code

## Author

**Syolandita**
[GitHub](https://github.com/syolandita)