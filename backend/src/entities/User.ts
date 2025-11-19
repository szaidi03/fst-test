import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { Survey } from "./Survey";
import { Response } from "./Response";

@Entity("users")
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true })
    email!: string;

    @Column()
    password!: string; // Hashed password

    @Column({ default: 'user' })
    role!: string; // 'user', 'admin'

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @OneToMany(() => Survey, survey => survey.user)
    surveys!: Survey[];

    @OneToMany(() => Response, response => response.user)
    responses!: Response[];
}
