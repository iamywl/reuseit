import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';

// Korean university email domains
const UNIVERSITY_DOMAINS: Record<string, string> = {
  'snu.ac.kr': '서울대학교',
  'yonsei.ac.kr': '연세대학교',
  'korea.ac.kr': '고려대학교',
  'kaist.ac.kr': '카이스트',
  'skku.edu': '성균관대학교',
  'hanyang.ac.kr': '한양대학교',
  'sogang.ac.kr': '서강대학교',
  'cau.ac.kr': '중앙대학교',
  'postech.ac.kr': '포항공대',
  'ewha.ac.kr': '이화여자대학교',
};

interface RegisterDto {
  email: string;
  password: string;
  name: string;
}

interface LoginDto {
  email: string;
  password: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  private validateUniversityEmail(email: string): string {
    const domain = email.split('@')[1];
    if (!domain) {
      throw new BadRequestException('유효하지 않은 이메일 형식입니다.');
    }

    const university = UNIVERSITY_DOMAINS[domain];
    if (!university) {
      throw new BadRequestException(
        '대학교 이메일(@ac.kr, @edu)로만 가입할 수 있습니다.',
      );
    }

    return university;
  }

  async register(dto: RegisterDto) {
    const university = this.validateUniversityEmail(dto.email);

    const existingUser = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('이미 등록된 이메일입니다.');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(dto.password, salt);

    const user = this.userRepository.create({
      email: dto.email,
      password: hashedPassword,
      name: dto.name,
      university,
    });

    await this.userRepository.save(user);

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
    });

    return {
      accessToken: token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        university: user.university,
        mannerScore: user.mannerScore,
      },
    };
  }

  async login(dto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException('이메일 또는 비밀번호가 일치하지 않습니다.');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('이메일 또는 비밀번호가 일치하지 않습니다.');
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
    });

    return {
      accessToken: token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        university: user.university,
        mannerScore: user.mannerScore,
      },
    };
  }
}
