const request = require('supertest');
const app = require('./app');

describe('App', () => {
  it('should respond to GET / with 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toMatch(/hello/i); // Adjust based on your response
  });
});