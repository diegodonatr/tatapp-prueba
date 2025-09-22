import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class RequestInterceptorInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    console.log(response.header());
    console.log('Interceptor - Antes');
    

    return next.handle().pipe(
      map((value)=>{
        console.log('Interceptor - Despues');
        console.log('Valor de requestId:', request['requestId']);
        console.log('Metodo HTTP:', request.method);
        console.log('Path:', request.originalUrl);
        if (request.body){
          console.log('Body:',request.body);
        }
        response.header('x-request-id', request['requestId']);
        
        return value;
      })
    );
  }
}
