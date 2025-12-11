/**
 * Echo Service Implementation
 * 
 * @proto protos/echo.proto
 * @service echo.Echo
 */
import type { ServiceImpl } from '@connectrpc/connect';
import { Echo, type EchoRequest, type EchoResponse } from '../generated/echo_pb';
import { Log } from './utils';

/**
 * Echo service class with logging
 */
class EchoServiceClass {
  /**
   * Echo RPC - returns the same message back
   * @endpoint POST /v1/echo
   */
  @Log
  async echo(req: EchoRequest): Promise<EchoResponse> {
    return { message: req.message } as EchoResponse;
  }
}

const echoService = new EchoServiceClass();

/**
 * Echo service implementation using Connect.
 * Implements the Echo service defined in protos/echo.proto
 */
export const echoServiceImpl: ServiceImpl<typeof Echo> = {
  echo: (req) => echoService.echo(req),
};
