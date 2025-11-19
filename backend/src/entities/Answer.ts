import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Response } from "./Response";
import { Question } from "./Question";

@Entity()
export class Answer {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Response, response => response.answers)
    response!: Response;

    @ManyToOne(() => Question)
    question!: Question;

    @Column("text", { array: true, nullable: true }) // For checkbox, or single value for others
    value!: string[] | string;
}
