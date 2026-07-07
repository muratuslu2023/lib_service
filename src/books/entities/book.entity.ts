import { BaseEntity, Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({
    name: "BookTable"
})
export class BookEntity extends BaseEntity{    
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({
        type: "character varying",
        length: 50
    })
    title!: string;


    @Column({
        type: "character varying",
        length: 50
    })
    author!: string;


    @Column({
        type:"number",
    })
    pageCount!: number;

    @CreateDateColumn()
    createdAt!: Date;
}
