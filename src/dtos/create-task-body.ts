import { TaskStatus } from "generated/prisma/client";
import { IsString, IsEnum, IsDate, IsNotEmpty, IsDateString, Length } from 'class-validator';
import { Type } from "class-transformer";

export class CreateTaskBody {
    @IsString()
    @IsNotEmpty()
    @Length(3, 50)
    title: string;
    @IsString()
    @IsNotEmpty()
    @Length(3, 255)
    description: string;
    @IsEnum(TaskStatus)
    @IsNotEmpty()
    status: TaskStatus;
    @IsString()
    @IsNotEmpty()
    userId: string;
    @Type(() => Date)
    @IsDate()
    @IsNotEmpty()
    startTime: Date;
    @IsDateString()
    @IsNotEmpty()
    endTime: Date;
}