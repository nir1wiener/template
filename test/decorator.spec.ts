import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Log } from '../src/utils';

describe('Log decorator', () => {
  let consoleSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  it('should log method calls with the Log decorator', () => {
    class TestClass {
      @Log
      greet(name: string): string {
        return `Hello, ${name}!`;
      }
    }

    const instance = new TestClass();
    const result = instance.greet('World');

    expect(result).toBe('Hello, World!');
    expect(consoleSpy).toHaveBeenCalledWith('[LOG] Calling greet with arguments:', ['World']);
    expect(consoleSpy).toHaveBeenCalledWith('[LOG] greet returned:', 'Hello, World!');
  });
});
