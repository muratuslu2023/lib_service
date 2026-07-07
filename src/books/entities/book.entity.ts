import { BaseEntity, Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({
    name: "BookTable"
})
export class BookEntity extends BaseEntity{    
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        name: "title",
        type: "character varying",
        length: 50,
        nullable: false
    })
    title: string;


    @Column({
        name: "author",
        type: "character varying",
        length: 50,
        nullable: false
    })
    author: string;


    @Column({
        name: "page_count",
        type:"int",
        nullable: false
    })
    pageCount: number;

    @CreateDateColumn()
    createdAt: Date;
}
