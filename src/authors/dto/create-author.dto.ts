import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateAuthorDto {
    @IsString({ message: "Nama pengarang harus berupa teks" })
    @IsNotEmpty({ message: "Nama pengarang Harus Diisi" })
    readonly nama_pengarang: string;

    @IsOptional()
    @IsString({ message: "Foto harus berupa teks" })
    readonly foto?: string;

    @IsString({ message: "Alamat harus berupa teks" })
    @IsNotEmpty({ message: "Alamat Harus Diisi" })
    readonly alamat: string;
}