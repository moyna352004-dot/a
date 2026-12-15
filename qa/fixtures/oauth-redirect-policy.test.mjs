import test from 'node:test';
import assert from 'node:assert/strict';
import { isAllowedCallback } from './oauth-redirect-policy.mjs';
const allow = new Set(['https://app.example.com/auth/callback','https://preview.example.com/auth/callback']);

test('allows exact production callback with OAuth query', () => assert.equal(isAllowedCallback('https://app.example.com/auth/callback?code=x&state=y', allow), true));
test('allows exact preview callback', () => assert.equal(isAllowedCallback('https://preview.example.com/auth/callback?code=x', allow), true));
test('rejects unregistered origin', () => assert.equal(isAllowedCallback('https://evil.example/auth/callback?code=x', allow), false));
test('rejects HTTP downgrade', () => assert.equal(isAllowedCallback('http://app.example.com/auth/callback?code=x', allow), false));
test('rejects external next redirect', () => assert.equal(isAllowedCallback('https://app.example.com/auth/callback?code=x&next=https://evil.example', allow), false));
test('rejects scheme-relative next redirect', () => assert.equal(isAllowedCallback('https://app.example.com/auth/callback?code=x&next=//evil.example', allow), false));
test('allows only known local next routes', () => assert.equal(isAllowedCallback('https://app.example.com/auth/callback?code=x&next=/dashboard', allow), true));
test('rejects URL userinfo host confusion', () => assert.equal(isAllowedCallback('https://app.example.com@evil.example/auth/callback', allow), false));
