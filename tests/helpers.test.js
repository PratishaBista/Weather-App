import test from 'node:test';
import assert from 'node:assert/strict';
import { formatWindSpeed, getIconClass, getShortDay, getStorageKey, hasPastWeather, isFresh } from '../public/js/helpers.js';

test('wind speed is changed from m/s to km/h', () => {
    assert.equal(formatWindSpeed(10), '36.0 km/h');
    assert.equal(formatWindSpeed(2.29), '8.2 km/h');
});

test('unknown icons use a cloud', () => {
    assert.equal(getIconClass('01d'), 'bx bx-sun');
    assert.equal(getIconClass('unknown'), 'bx bx-cloud');
});

test('saved weather is only used for 10 minutes', () => {
    const now = 1_000_000_000;
    assert.equal(isFresh(now - 60_000, now), true);
    assert.equal(isFresh(now - 10 * 60_000, now), false);
    assert.equal(isFresh(now + 60_000, now), false);
    assert.equal(isFresh(undefined, now), false);
});

test('the same city always uses the same storage key', () => {
    assert.equal(getStorageKey(' Delhi '), getStorageKey('delhi'));
});

test('only Haldwani has past weather', () => {
    assert.equal(hasPastWeather('Haldwani, IN'), true);
    assert.equal(hasPastWeather('haldwani'), true);
    assert.equal(hasPastWeather('Delhi'), false);
});

test('dates are shown as short day names', () => {
    assert.equal(getShortDay('2024-02-14'), 'Wed');
});
