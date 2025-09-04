const http = require('http');

describe('HTTP Server', () => {
  let server;
  beforeAll((done) => {
    server = require('./index');
    done();
  });

  afterAll((done) => {
    server.close(done);
  });

  it('should respond with Hello, World!', (done) => {
    http.get('http://127.0.0.1:3000/', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        expect(res.statusCode).toBe(200);
        expect(data).toBe('Hello, World!\n');
        done();
      });
    });
  });
});