import { Column, Entity, ForeignKey, JoinColumn, PrimaryGeneratedColumn } from "typeorm";
import { ManyToOne } from "typeorm/browser";
import { UserEntity } from "./user.entity";

@Entity({
    name: "ContactTable"
})
export class ContactEntity{
    @PrimaryGeneratedColumn({
        name: "contact_id"
    })
    id!: number;

    @ManyToOne(() => UserEntity, (user) => user.contacts)
    @JoinColumn({
        name: "user_id"
    })
    user!: UserEntity;

    @Column({
        name: "phone",
        type: "varying character",
        length: 15
    })
    phone!: string;


    @Column({
        name: "email",
        type: "varying character",
        length: 50
    })
    email!: string;

    @Column({
        name: "address",
        type: "text"
    })
    address!: string;
};