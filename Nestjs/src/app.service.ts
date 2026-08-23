import { Injectable } from '@nestjs/common';
// json import
@Injectable()
export class AppService {
  getHello(): string {
    return 'hye malaika'; // send json file data
  }

  getname(): string {
    return 'Nest js';
  }

  getHye():string{
    return 'hye';
  }

   getBye():string{
    return 'bye';
  }

  
}