import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("entrenador")

export class Entrenador {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    nombre:string;

    @Column()
    nacionalidad:string;

    @Column()
    experiencia:number;

    @Column()
    equipo:string;
}
