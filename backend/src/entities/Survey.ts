import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { User } from "./User";
import { Question } from "./Question";

@Entity()
export class Survey {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    title!: string;

    @Column()
    description!: string;

    @Column({ default: 'draft' }) // e.g., 'draft', 'published', 'closed'
    status!: string;

    @ManyToOne(() => User, user => user.surveys)
    user!: User;

    @OneToMany(() => Question, question => question.survey, { cascade: true })
    questions!: Question[];
}
