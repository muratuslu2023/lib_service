import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ContactEntity } from "./contact.entity";

@Entity({
    name:"UserTable"
})
export class UserEntity {
    @PrimaryGeneratedColumn({
        name: "user_id"
    })
    id!: number;

    @Column({
        name: "name",
        type:"char varying",
        length: 50,
        nullable: false
    })
    name!: string;

    @Column({
        name: "username",
        type:"varying character",
        length: 50,
        unique: true,
        nullable: false
    })
    username!: string;


    @Column({
        name: "password",
        type:"text"
    })
    password!: string;


    @CreateDateColumn({
        name: "created_at"
    })
    createdAt!: Date;

    @OneToMany(() => ContactEntity, (contact) => contact.user)
    contacts!: ContactEntity[];
}
