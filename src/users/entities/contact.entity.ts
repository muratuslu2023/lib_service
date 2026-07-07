import { Column, Entity, ForeignKey, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ManyToOne } from "typeorm";
import { UserEntity } from "./user.entity";

@Entity({
    name: "ContactTable"
})
export class ContactEntity{
    @PrimaryGeneratedColumn({
        name: "contact_id"
    })
    id: number;

    @OneToOne(() => UserEntity, (user) => user.contact)
    @JoinColumn({
        name: "user_id"
    })
    user: UserEntity;

    @Column({
        name: "phone",
        type: "character varying",
        length: 15,
        nullable: false
    })
    phone: string;


    @Column({
        name: "email",
        type: "character varying",
        length: 50,
        nullable: false
    })
    email: string;

    @Column({
        name: "address",
        type: "text",
    })
    address: string;
};