import { Column, CreateDateColumn, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ContactEntity } from "./contact.entity";

@Entity({
    name:"UserTable"
})
export class UserEntity {
    @PrimaryGeneratedColumn({
        name: "user_id"
    })
    id: number;

    @Column({
        name: "name",
        type:"character varying",
        length: 50,
        nullable: false
    })
    name: string;

    @Column({
        name: "username",
        type:"character varying",
        length: 50,
        unique: true,
        nullable: false
    })
    username: string;


    @Column({
        name: "password",
        type:"text"
    })
    password: string;


    @CreateDateColumn({
        name: "created_at"
    })
    createdAt: Date;

    @OneToOne(() => ContactEntity, (contact) => contact.user, {cascade: true})
    contact: ContactEntity;
}
