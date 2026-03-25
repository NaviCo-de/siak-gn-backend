import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { eq } from 'drizzle-orm';
import { db } from 'src/db';
import { usersTable } from 'src/db/schema';
import { RegisterDto } from './dto/register.dto';\
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService) {}

    private generateToken(user: any) {
        const payload = { sub: user.id, email: user.email, role: user.role }
        return this.jwtService.sign(payload);
    }

    async registerUser(data: RegisterDto) {
        const existingUser = await db.select().from(usersTable).where(eq(usersTable.email, data.email));

        if (existingUser.length > 0) {
            throw new ConflictException("Email ini sudah terdaftar di sistem!");
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(data.password, saltRounds);
        
        const insertedUser = await db.insert(usersTable).values({
            nama: data.nama,
            email: data.email,
            password: hashedPassword,
            role: data.role
        }).returning();

        const newUser = insertedUser[0];
        const token = this.generateToken(newUser);

        return {
            message: 'Registrasi Berhasil',
            access_token: token,
            user: {
                id: newUser.id,
                nama: newUser.nama,
                email: newUser.email,
                role: newUser.role
            }
        }
    }

    async loginUser(data: LoginDto) {
        const foundUsers = await db.select().from(usersTable).where(eq(usersTable.email, data.email));
        const user = foundUsers[0]

        if (!user) {
            throw new UnauthorizedException("Email atau password salah!")
        }

        const isPasswordValid = await bcrypt.compare(data.password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException("Email atau password salah!")
        }

        const token = this.generateToken(user);
        return {
            message: "Login berhasil!",
            access_token: token,
            user: {
                id: user.id,
                nama: user.nama,
                email: user.email,
                role: user.role
            }
        }
    }
}
