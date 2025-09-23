import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { Response, Request } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {

    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const statusCode = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    let message = '';
    if (typeof exceptionResponse === 'string') {
      message = exceptionResponse;
    } else if (
      typeof exceptionResponse === 'object' &&
      (exceptionResponse as any).message
    ) {
      const msg = (exceptionResponse as any).message;
      message = Array.isArray(msg) ? msg[0] : msg;
    }

    console.log('--------HttpExceptionFilter--------')
    console.log('RequestId: ', request['requestId'] || 'no-id');
    console.log('Código de error: ', statusCode);
    console.log('Mensaje: ', message);

    response.status(statusCode).json({
      requestId: request['requestId'] || null,
      statusCode,
      message,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
