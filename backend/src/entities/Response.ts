import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { Survey } from "./Survey";
import { User } from "./User";
import { Answer } from "./Answer";

@Entity()
export class Response {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Survey)
    survey!: Survey;

    @ManyToOne(() => User) // Optional, if responses are anonymous, omit this
    user!: User;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    submittedAt!: Date;

    @OneToMany(() => Answer, answer => answer.response, { cascade: true })
    answers!: Answer[];
}
