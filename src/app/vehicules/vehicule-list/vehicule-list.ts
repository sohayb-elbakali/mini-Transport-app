import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { VehiculeService } from '../../services/vehicule.service';
import { Vehicule } from '../../models/vehicule.model';

@Component({
  selector: 'app-vehicule-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './vehicule-list.html',
  styleUrl: './vehicule-list.scss',
  standalone: true
})
export class VehiculeList implements OnInit {
  vehicules: Vehicule[] = [];

  constructor(private vehiculeService: VehiculeService) {}

  ngOnInit() {
    this.loadVehicules();
  }

  loadVehicules() {
    this.vehiculeService.getAll().subscribe(data => {
      this.vehicules = data;
    });
  }

  deleteVehicule(id: number | undefined) {
    if (!id) return;
    if (confirm('Êtes-vous sûr de vouloir supprimer ce véhicule?')) {
      this.vehiculeService.delete(id).subscribe(() => {
        this.loadVehicules();
      });
    }
  }
}
