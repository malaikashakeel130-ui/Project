import { Controller,Get,Post,Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {



    constructor(private authService:AuthService){}


        @Post('login')
        Islogin ( @Body() body: {email:string, password :string})
        {
             return this.authService.login(
                     
                body.email,
                body.password
             )

             
        }
    
    }
