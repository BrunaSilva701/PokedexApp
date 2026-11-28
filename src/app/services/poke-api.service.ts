import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PokeAPIService {

  constructor(private httpClient: HttpClient) { }

  // Busca por numeros entre 1 e 100
  getPokeAPIService(id: number = Math.floor(Math.random() * 100) + 1) {
    return this.httpClient.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
  }
}
