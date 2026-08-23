import { Body, Controller, Post, Get, Query } from '@nestjs/common';
import { createStudentDto } from './dto/create-student.dto';
import { StudentService } from './student.service';
import { get } from 'http';

@Controller('student')
export class StudentController {

     constructor(private readonly StudentService: StudentService) {}
  @Post('post')
  createStudent(@Body() data: createStudentDto) {
    return data;
  }



  @Get('result')
  getResult(@Query('marks') marks: string) {
    const marksResult = marks.split(',').map(Number);

    return this.StudentService.calculateResult(marksResult);
  }
}
