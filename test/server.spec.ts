import { describe, it, expect, beforeAll, afterAll } from 'vitest';

describe('Connect Server - Echo endpoint', () => {
  let server: ReturnType<typeof import('../src/server').server.listen>;
  const port = 3001;

  beforeAll(async () => {
    const { server: httpServer } = await import('../src/server');
    await new Promise<void>((resolve) => {
      server = httpServer.listen(port, () => resolve());
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => {
      server?.close(() => resolve());
    });
  });

  it('should echo the message via Connect protocol', async () => {
    const response = await fetch(`http://localhost:${port}/echo.Echo/Echo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Hello, World!' }),
    });
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.message).toBe('Hello, World!');
  });

  it('should echo a different message', async () => {
    const response = await fetch(`http://localhost:${port}/echo.Echo/Echo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Testing 123' }),
    });
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.message).toBe('Testing 123');
  });
});
