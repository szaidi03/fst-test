import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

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

    // Future relations will be added here
    // @OneToMany(() => Survey, survey => survey.user)
    // surveys!: Survey[];

    // @OneToMany(() => Response, response => response.user)
    // responses!: Response[];
}
