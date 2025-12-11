import { createServer } from 'node:http';
import { connectNodeAdapter } from '@connectrpc/connect-node';
import type { ConnectRouter } from '@connectrpc/connect';
import { Echo } from '../generated/echo_pb';
import { echoServiceImpl } from './EchoService';

const port = process.env.PORT || 3000;

/**
 * Create the Connect router with all services
 */
function routes(router: ConnectRouter) {
  router.service(Echo, echoServiceImpl);
}

/**
 * Create the Connect handler that supports:
 * - gRPC-Web (application/grpc-web)
 * - Connect protocol (application/connect+proto, application/connect+json)
 * 
 * Note: Full gRPC (HTTP/2) requires http2 server with TLS
 */
const handler = connectNodeAdapter({ routes });

/**
 * Create HTTP/1.1 server (works with Connect protocol and gRPC-Web)
 */
const server = createServer(handler);

/**
 * Start the unified server
 */
function startServer(): void {
  server.listen(port, () => {
    console.log(`Server running on port ${port}`);
    console.log(`Supports: Connect protocol (JSON/Proto), gRPC-Web`);
    console.log(`Endpoint: POST /echo.Echo/Echo`);
  });
}

export { server, routes, startServer };

if (import.meta.url === `file://${process.argv[1]}`) {
  startServer();
}
