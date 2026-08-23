import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {

  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {

    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      'roles',
      [
        context.getClass(),
        context.getHandler(),
      ],
    );

    if (!requiredRoles) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const userRole = request.headers['x user-Role'] ;
console.log("required roles:", requiredRoles);
    console.log("user role:",userRole);
    return requiredRoles.includes(userRole);
    
  }
}