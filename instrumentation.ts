/**
 * Instrumentation file for Next.js 15
 * This file is used for monitoring, debugging, and performance tracking
 * It runs once when the server starts
 */

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Server-side instrumentation
    console.log('🚀 Server instrumentation initialized');
    
    // Performance monitoring
    const startTime = Date.now();
    
    // Log server startup
    console.log('📊 Server Environment:', {
      nodeVersion: process.version,
      platform: process.platform,
      environment: process.env.NODE_ENV,
      nextRuntime: process.env.NEXT_RUNTIME,
    });

    // Monitor memory usage
    const memoryUsage = process.memoryUsage();
    console.log('💾 Initial Memory Usage:', {
      rss: `${Math.round(memoryUsage.rss / 1024 / 1024)}MB`,
      heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)}MB`,
      heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
      external: `${Math.round(memoryUsage.external / 1024 / 1024)}MB`,
    });

    // Set up periodic memory monitoring
    if (process.env.NODE_ENV === 'development') {
      setInterval(() => {
        const mem = process.memoryUsage();
        console.log('💾 Memory Check:', {
          heapUsed: `${Math.round(mem.heapUsed / 1024 / 1024)}MB`,
          timestamp: new Date().toISOString(),
        });
      }, 60000); // Every 60 seconds
    }

    // Error handling
    process.on('unhandledRejection', (reason, promise) => {
      console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
    });

    process.on('uncaughtException', (error) => {
      console.error('❌ Uncaught Exception:', error);
    });

    // Log initialization time
    const initTime = Date.now() - startTime;
    console.log(`✅ Server instrumentation completed in ${initTime}ms`);

    // In production, you would initialize monitoring services here:
    // - Sentry for error tracking
    // - DataDog for APM
    // - OpenTelemetry for distributed tracing
    // - Custom analytics services
    
    // Example: Initialize Sentry (uncomment and configure)
    // if (process.env.SENTRY_DSN) {
    //   const Sentry = await import('@sentry/nextjs');
    //   Sentry.init({
    //     dsn: process.env.SENTRY_DSN,
    //     environment: process.env.NODE_ENV,
    //     tracesSampleRate: 1.0,
    //   });
    //   console.log('✅ Sentry initialized');
    // }

    // Example: Initialize OpenTelemetry (uncomment and configure)
    // const { NodeSDK } = await import('@opentelemetry/sdk-node');
    // const sdk = new NodeSDK({
    //   serviceName: 'next-ap',
    // });
    // sdk.start();
    // console.log('✅ OpenTelemetry initialized');
  }

  if (process.env.NEXT_RUNTIME === 'edge') {
    // Edge runtime instrumentation
    console.log('⚡ Edge runtime instrumentation initialized');
    
    // Edge-specific monitoring
    // Note: Some Node.js APIs are not available in Edge runtime
    console.log('📊 Edge Environment:', {
      runtime: process.env.NEXT_RUNTIME,
      environment: process.env.NODE_ENV,
    });
  }
}

// Optional: onRequestError hook for detailed error logging
export async function onRequestError(
  error: Error,
  request: {
    path: string;
    method: string;
    headers: Record<string, string>;
  }
) {
  console.error('🔴 Request Error:', {
    error: error.message,
    stack: error.stack,
    path: request.path,
    method: request.method,
    userAgent: request.headers['user-agent'],
    timestamp: new Date().toISOString(),
  });

  // In production, send to error tracking service
  // await sendToErrorTrackingService(error, request);
}