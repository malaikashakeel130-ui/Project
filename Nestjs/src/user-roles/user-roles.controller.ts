import { Controller,Get, UseGuards } from '@nestjs/common';
import { RolesGuard } from '../guard/roles/roles.guard';
import { Roles } from '../guard/roles/roles.decorator';
import { Role } from '../guard/roles/roles.enums';
@Controller('user-roles')
export class UserRolesController {

  @Get('admin-data')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin)
  getAdminData() {
    return {
      message: 'only admin can see this data',
    };
  }

  @Get('user-data')
  getuserData() {
    return {
      message: 'anyone can access data',
    };
  }
}