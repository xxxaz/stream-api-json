import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

// Use Node's package resolver, not Jest's mapping back to the TypeScript sources.
for (const [specifier, member] of [
    ['@xxxaz/stream-api-json', 'JsonStreamingParser'],
    ['@xxxaz/stream-api-json/helpers-node', 'fromNodeReadable'],
    ['@xxxaz/stream-api-json/helpers-browser', 'parseFromResponse'],
]) {
    assert.equal(typeof require(specifier)[member], 'function');
    assert.equal(typeof (await import(specifier))[member], 'function');
}
