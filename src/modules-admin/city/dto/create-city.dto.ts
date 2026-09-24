import { IsString, IsNumber, IsNotEmpty, IsOptional, IsInt, Min, Max } from 'class-validator';

export class CreateCityDto {
    @IsString()
    @IsNotEmpty({ message: 'Поле name не може бути порожнім!' })
    name: string
    @IsNumber()
    @IsNotEmpty({ message: 'Поле timeZone не може бути порожнім!' })
    timeZoneId: number
    @IsNumber()
    @IsNotEmpty({ message: 'Поле statusId не може бути порожнім!' })
    statusId: number
    @IsOptional()
    @IsInt({ message: 'Поле playersMin має бути цілим числом!' })
    @Min(1, { message: 'Поле playersMin має бути не менше 1!' })
    @Max(100, { message: 'Поле playersMin має бути не більше 100!' })
    playersMin?: number | null
    @IsOptional()
    @IsInt({ message: 'Поле playersMax має бути цілим числом!' })
    @Min(1, { message: 'Поле playersMax має бути не менше 1!' })
    @Max(100, { message: 'Поле playersMax має бути не більше 100!' })
    playersMax?: number | null
}
