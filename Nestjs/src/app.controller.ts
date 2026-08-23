import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('msg')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('message')
  getHello(): string {
    console.log("Malaika")
    return "hello malaika"
  }
  @Get('name')
  getname():string{
    return this.appService.getname();
  }

  @Get('user')
  getHye(){
    const Hye = this.appService.getHye();
    const Bye = this.appService.getBye();

    return{
      Hye,
      Bye
    }
  }
}
