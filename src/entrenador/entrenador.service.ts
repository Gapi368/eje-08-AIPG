import { Inject, Injectable } from '@nestjs/common';
import { CreateEntrenadorDto } from './dto/create-entrenador.dto';
import { UpdateEntrenadorDto } from './dto/update-entrenador.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Entrenador } from './entities/entrenador.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EntrenadorService {
  constructor(@InjectRepository(Entrenador) private repoEntrenador: Repository<Entrenador>) {

  }

  create(createEntrenadorDto: CreateEntrenadorDto): Promise<Entrenador> {
    const entrenador = this.repoEntrenador.create(createEntrenadorDto);
    return this.repoEntrenador.save(entrenador);
  }

  findAll(): Promise<Entrenador[]> {
    return this.repoEntrenador.find();
  }

  findOne(id: number): Promise<Entrenador | null> {
    return this.repoEntrenador.findOneBy({ id });
  }

  async update(id: number, updateEntrenadorDto: UpdateEntrenadorDto): Promise<Entrenador | null> {
    await this.repoEntrenador.update(id, updateEntrenadorDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.repoEntrenador.delete(id);
  }
}
