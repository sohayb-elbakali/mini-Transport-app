import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Trajet } from '../models/trajet.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TrajetService {
  private api = 'http://localhost:3000/trajets';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Trajet[]> {
    return this.http.get<Trajet[]>(this.api);
  }

  get(id: number) {
    return this.http.get<Trajet>(`${this.api}/${id}`);
  }

  create(t: Trajet) {
    return this.http.post<Trajet>(this.api, t);
  }

  update(t: Trajet) {
    return this.http.put<Trajet>(`${this.api}/${t.id}`, t);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
