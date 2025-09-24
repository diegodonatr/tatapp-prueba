import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class RequestInterceptorInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    // Flujo de entrada
    console.log('-----------Interceptor Entrada-----------')
    console.log('req_id: ', request['requestId']);
    console.log(`${request.method} - ${request.originalUrl}`);
     if (request.body){
          console.log(request.body);
     }
    
    return next.handle().pipe(
      map((value)=>{
        console.log('-----------Interceptor Salida-----------');
        console.log('req_id: ', request['requestId']);
        console.log(value);
        
        response.header('x-request-id', request['requestId']);
        
        return value;
      }),
    );
  }
}