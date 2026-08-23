import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { access } from 'fs';

@Injectable()
export class AuthService {


    constructor(private JwtService:JwtService){}

    async login(name:string,email:string){
         
        const user={
            id:Number,
            email:email,
        }

        const token=this.JwtService.sign({
            sub:user.id,
            email:user.email
        });

        return{
            message:'login successfully',
            access_token:token
        };

    }



}
