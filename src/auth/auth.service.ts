import { ConflictException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { eq } from 'drizzle-orm';
import { db } from 'src/db';
import { usersTable } from 'src/db/schema';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService) {}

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

        return this.generateToken(newUser);
    }

    private generateToken(user: any) {
        const payload = { sub: user.id, email: user.email, role: user.role }
        return {
            message: 'Registrasi Berhasil',
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                nama: user.nama,
                email: user.email,
                role: user.role
            }
        }
    }
}
