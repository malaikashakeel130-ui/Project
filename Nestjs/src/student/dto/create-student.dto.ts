import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class createStudentDto {

  @IsEmail({}, { message: 'Please enter a valid email' })
  email!: string;

  @IsNotEmpty({ message: 'Name is required' })
  name!: string;

  @MinLength(5, { message: 'Password must be at least 5 characters' })
  password!: string;
}