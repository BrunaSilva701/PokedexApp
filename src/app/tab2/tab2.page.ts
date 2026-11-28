import { ChangeDetectorRef, Component } from '@angular/core';
import { PokeAPIService } from '../services/poke-api.service';
@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})

export class Tab2Page {
  pokemon: any = {
    name: '',
    front_default: '',
    abilities: [] as string[],
    height: '',
    weight: '',
    idPokedex: '',
    order: ''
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
        value.sprites.other.dream_world.front_default || value.sprites.front_default;
        this.pokemon.abilities = value.abilities.map(
          (slot: any) => slot.ability.name
        );
        this.pokemon.height = value.height;
        // O peso retornado pela API está em hectogramas; converte para kg.
        this.pokemon.weight = value.weight / 10;
        this.pokemon.idPokedex = value.id;
        this.pokemon.order = value.order;
        this.carregando = false;
        // A resposta chega por subscribe; avisa o Angular para redesenhar a tela.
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

