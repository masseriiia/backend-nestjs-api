import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column({unique: true})
    username: string

    @Column({unique: true})
    email: string

    @Column({ select: false })
    password: string

    @Column()
    age: number

    @Column({
        type: "varchar",
        length: 1000
    })
    description: string
}