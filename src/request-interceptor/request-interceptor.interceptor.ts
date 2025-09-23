import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class RequestInterceptorInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    // Flujo de entrada
    console.log('-----------Interceptor Entrada-----------')
    console.log('Valor de requestId:', request['requestId']);
    console.log('Path:', request.originalUrl);
    console.log('Metodo HTTP:', request.method);
     if (request.body){
          console.log('Body:', request.body);
     }
    
    return next.handle().pipe(
      map((value)=>{
        console.log('-----------Interceptor Salida-----------');
        console.log('Valor de requestId:', request['requestId']);
        console.log('Respuesta del Servicio:', value);
        
        response.header('x-request-id', request['requestId']);
        
        return value;
      }),
    );
  }
}