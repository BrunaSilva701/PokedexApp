import { ChangeDetectorRef, Component } from '@angular/core';
import { PokeAPIService } from '../services/poke-api.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})

export class Tab1Page {
  pokemon: any = {
    name: '',
    front_default: '',
    abilities: '',
    height: '',
    weight: ''
  };

  carregando = false;
  erro = '';

  constructor(
    private pokeAPIService: PokeAPIService,
    private changeDetector: ChangeDetectorRef
  ) { }

  buscarPokemon() {
    this.carregando = true;
    this.erro = '';

    this.pokeAPIService.getPokeAPIService().subscribe({
      next: (value: any) => {
        this.pokemon.name = value.name;
        this.pokemon.front_default =
        value.sprites?.other?.dream_world?.front_default || value.sprites?.front_default || '';
        this.pokemon.abilities = value.abilities.length;
        this.pokemon.height = value.height;
        // Peso em kg.
        this.pokemon.weight = value.weight / 10;
        this.carregando = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.erro = 'Não foi possível buscar o Pokémon. Tente novamente.';
        this.carregando = false;
        this.changeDetector.markForCheck();
      }
    });
  }
}

