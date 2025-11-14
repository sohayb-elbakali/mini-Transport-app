import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Vehicule } from '../models/vehicule.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class VehiculeService {
  private api = 'http://localhost:3000/vehicules';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Vehicule[]> {
    return this.http.get<Vehicule[]>(this.api);
  }

  get(id: number) {
    return this.http.get<Vehicule>(`${this.api}/${id}`);
  }

  create(v: Vehicule) {
    return this.http.post<Vehicule>(this.api, v);
  }

  update(v: Vehicule) {
    return this.http.put<Vehicule>(`${this.api}/${v.id}`, v);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
