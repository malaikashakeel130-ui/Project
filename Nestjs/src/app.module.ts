import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { StudentController } from './student/student.controller';
import { StudentModule } from './student/student.module';
import { UserModule } from './user/user.module';
import { UserRolesController } from './user-roles/user-roles.controller';
import { TaskService } from './task/task.service';
import { TaskController } from './task/task.controller';
import { TaskModule } from './task/task.module';
import { AuthModule } from './auth/auth.module';
import { ProjectController } from './project/project.controller';
import { ProjectService } from './project/project.service';
import { ProjectModule } from './project/project.module';


@Module({
  imports: [StudentModule, UserModule, TaskModule, AuthModule, ProjectModule],
  controllers: [AppController, UserRolesController, TaskController, ProjectController],
  providers: [AppService, TaskService, ProjectService],
})
export class AppModule {}
