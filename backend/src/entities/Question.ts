import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Survey } from "./Survey";

@Entity()
export class Question {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    text!: string;

    @Column()
    type!: string; // e.g., 'text', 'radio', 'checkbox', 'dropdown'

    @Column("text", { array: true, nullable: true })
    options!: string[] | null; // For 'radio', 'checkbox', 'dropdown'

    @ManyToOne(() => Survey, survey => survey.questions)
    survey!: Survey;
}
