import { Controller,Delete,Get,Post,Put,Body,Param } from '@nestjs/common';
import { UserService } from './user.service';
import type { Book } from './user.service';

@Controller('user')
export class UserController {

  constructor(private readonly userService: UserService) {}

   @Get('add')
   addBook():string{
    return this.userService.addBook();
   }

   @Delete('delete')
    removeBook() : string{
        return this.userService.removeBook();
    }

    //@Put('put')
    //updateBook():string{
   //     return this.userService.updateBook();
   // }

    @Get('find')
     findBooks() : string{
        return this.userService.findBooks();
    }


    @Get("all")
    getAllBooks():Book[]{
        return this.userService.book;
    }

    @Put('update')
    update(@Body()book:Book) :string{
        return this.userService.updateBooks(book);
    }

  @Delete('/Delete/:id')
Delete(@Param("id") bookid: string): string {
  return this.userService.removebooks(bookid);
}


    
    

}