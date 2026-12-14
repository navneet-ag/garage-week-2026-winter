import { DEV_SUBMISSION_SERVICE } from '../../blocks/form/constant.js';

// GARAGE WEEK ONLY: the dev forms collector (AWS 260153945418, ap-south-1).
// Nothing here goes to prod.
export const COLLECTOR_BASE_URL = DEV_SUBMISSION_SERVICE.replace(/\/+$/, '');

// The dev collector (1.10.2) serves the Google start/currentAttempt/list routes and AEP
// list/connect (IMS bearer required). AEP destination routes (schemas, destination,
// test-submission) are not deployed yet and return 404.
// Set this to false to make the app send nothing to the collector.
export const COLLECTOR_SUPPORTS_CONNECTIONS = true;

// Hosts allowed to override the collector base URL via ?api=; prevents sending
// the IMS bearer to an arbitrary URL supplied in a link.
const DEV_HOSTS = ['localhost', '127.0.0.1'];

function apiOverride(search, hostname) {
  const override = new URLSearchParams(search).get('api');
  return override && DEV_HOSTS.includes(hostname) ? override : null;
}

export function resolveBaseUrl(search, hostname) {
  return apiOverride(search, hostname) || COLLECTOR_BASE_URL;
}

// A local collector passed with ?api= is assumed to have the connections API.
export function connectionsAvailable(search, hostname) {
  return COLLECTOR_SUPPORTS_CONNECTIONS || !!apiOverride(search, hostname);
}

export function parseTenant(hash) {
  const [org, site] = (hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
  return org && site ? { org, site } : null;
}

export function parseMode(search) {
  return new URLSearchParams(search).get('mode') === 'destination' ? 'destination' : 'manage';
}

export function useMock(search, baseUrl) {
  return new URLSearchParams(search).get('mock') === '1' || !baseUrl;
}
