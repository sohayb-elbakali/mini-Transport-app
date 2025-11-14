import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TrajetService } from '../../services/trajets.service';
import { Trajet } from '../../models/trajet.model';

@Component({
  selector: 'app-trajet-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './trajet-list.html',
  styleUrl: './trajet-list.scss',
  standalone: true
})
export class TrajetList implements OnInit {
  trajets: Trajet[] = [];

  constructor(private trajetService: TrajetService) {}

  ngOnInit() {
    this.loadTrajets();
  }

  loadTrajets() {
    this.trajetService.getAll().subscribe(data => {
      this.trajets = data;
    });
  }

  deleteTrajet(id: number | undefined) {
    if (!id) return;
    if (confirm('Êtes-vous sûr de vouloir supprimer ce trajet?')) {
      this.trajetService.delete(id).subscribe(() => {
        this.loadTrajets();
      });
    }
  }
}
