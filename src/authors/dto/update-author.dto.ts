import { IsOptional, IsString } from "class-validator";

export class UpdateAuthorDto {
    @IsOptional()
    @IsString({ message: "Nama pengarang harus berupa teks" })
    readonly nama_pengarang?: string;

    @IsOptional()
    @IsString({ message: "Foto harus berupa teks" })
    readonly foto?: string;

    @IsOptional()
    @IsString({ message: "Alamat harus berupa teks" })
    readonly alamat?: string;
}