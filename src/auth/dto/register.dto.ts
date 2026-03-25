import { IsEmail, IsString, IsNotEmpty, MinLength, IsIn } from "class-validator";

export class RegisterDto {
    @IsNotEmpty({ message: "Nama tidak boleh kosong!" })
    @IsString({ message: "Nama harus berupa teks!" })
    nama: string;

    @IsNotEmpty({ message: "Email tidak boleh kosong!" })
    @IsEmail({}, { message: "Format email tidak valid!" })
    email: string;

    @IsNotEmpty({ message: "Password tidak boleh kosong!" })
    @MinLength(8, { message: "Password minimal 8 karakter" })
    password: string;

    @IsNotEmpty({ message: "Role tidak boleh kosong!" })
    @IsIn(["Dosen", "Mahasiswa"], { message: "Role hanya dapat berupa Dosen atau Mahasiswa" })
    role: "Dosen" | "Mahasiswa";
}