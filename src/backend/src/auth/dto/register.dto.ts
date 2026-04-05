import { IsEmail, IsNotEmpty, IsNumber, IsString, Matches, MaxLength, Min, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ description: 'University email (must end with ac.kr)', example: 'user@university.ac.kr' })
  @IsEmail()
  @Matches(/\.ac\.kr$/, { message: 'Email must be a university email ending with ac.kr' })
  email!: string;

  @ApiProperty({ description: 'Password (min 8 characters)', minLength: 8 })
  @IsString()
  @MinLength(8)
  password!: string;

  @ApiProperty({ description: 'Nickname', maxLength: 30 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  nickname!: string;

  @ApiProperty({ description: 'Department' })
  @IsString()
  @IsNotEmpty()
  department!: string;

  @ApiProperty({ description: 'Entrance year', example: 2023 })
  @IsNumber()
  @Min(2000)
  entranceYear!: number;
}
