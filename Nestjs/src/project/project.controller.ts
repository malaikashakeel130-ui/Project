import { Controller, Delete, Get, Param, Put,Body,Post } from '@nestjs/common';
import { ProjectService } from './project.service';

@Controller('project')
export class ProjectController {
  constructor(private readonly projectservice: ProjectService) {}

  @Get('user')
  getUser() {
    return this.projectservice.getUsers();
  }

  @Get('product')
  getProduct() {
    return this.projectservice.getProducts();
  }

  @Put('users')
  updateUser() {
    console.log('update users!');
    return this.projectservice.getUsers();
  }
  @Put('products')
  updateProduct() {
    console.log('update products!');
    return this.projectservice.getProducts();
  }

 @Delete('Delete/:id')
delProduct(@Param('id') id: number) {
  console.log('del', id);
  return this.projectservice.delProducts(id);
}

@Post('login')
login(@Body() body:any){
    return this.projectservice.Login(body.username);
}
}
