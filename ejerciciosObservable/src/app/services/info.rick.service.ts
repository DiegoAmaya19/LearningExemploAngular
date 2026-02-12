import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { personaje } from '../entitys/personaje';

@Injectable({
  providedIn: 'root',
})
export class infoRickService {
  private readonly baseUrl: string = 'https://rickandmortyapi.com/api/character';

  private readonly http = inject(HttpClient);

  getPersons(): Observable<personaje[]> {
    return this.http.get(this.baseUrl).pipe(
      map((res: any) => res.results));
  }
}
