import * as Sentry from '@sentry/sveltekit';

Sentry.init({
  dsn: 'https://c9671f3ef266e620f42638893b9b370a@o4510832782802944.ingest.de.sentry.io/4510832785358928',

  tracesSampleRate: 1.0,

  // Enable logs to be sent to Sentry
  enableLogs: true,

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: import.meta.env.DEV,
});