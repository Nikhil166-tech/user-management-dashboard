import '@testing-library/jest-dom';
import { beforeAll, afterEach, afterAll } from 'vitest';

// You can add global mocks here if needed (e.g. fetch, localStorage)
globalThis.fetch = globalThis.fetch || (() => Promise.resolve({
  json: () => Promise.resolve([]),
}));
