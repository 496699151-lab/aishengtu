import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { SupabaseService } from "../storage/supabase.service";

@Injectable()
export class AuthService {
  constructor(
    private readonly supabaseService: SupabaseService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const { data, error } = await this.supabaseService.admin.auth.admin.createUser({
      email: dto.email,
      password: dto.password,
      email_confirm: true,
    });

    if (error || !data.user) {
      throw new UnauthorizedException(error?.message || "Failed to register user");
    }

    return this.issueToken(data.user.id, data.user.email || dto.email);
  }

  async login(dto: LoginDto) {
    const { data, error } = await this.supabaseService.public.auth.signInWithPassword({
      email: dto.email,
      password: dto.password,
    });

    if (error || !data.user) {
      throw new UnauthorizedException(error?.message || "Invalid credentials");
    }

    return this.issueToken(data.user.id, data.user.email || dto.email);
  }

  private issueToken(id: string, email: string) {
    const accessToken = this.jwtService.sign({ id, email });
    return {
      accessToken,
      user: { id, email },
    };
  }
}
