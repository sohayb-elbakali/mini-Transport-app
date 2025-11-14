import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TrajetService } from '../../services/trajets.service';
import { VehiculeService } from '../../services/vehicule.service';
import { Vehicule } from '../../models/vehicule.model';

@Component({
  selector: 'app-trajet-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './trajet-form.html',
  styleUrl: './trajet-form.scss',
  standalone: true
})
export class TrajetForm implements OnInit {
  trajetForm: FormGroup;
  isEditMode = false;
  trajetId?: number;
  vehicules: Vehicule[] = [];

  constructor(
    private fb: FormBuilder,
    private trajetService: TrajetService,
    private vehiculeService: VehiculeService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.trajetForm = this.fb.group({
      villeDepart: ['', Validators.required],
      villeArrivee: ['', Validators.required],
      heureDepart: ['', Validators.required],
      heureArrivee: [''],
      vehiculeId: [null]
    });
  }

  ngOnInit() {
    this.vehiculeService.getAll().subscribe(data => {
      this.vehicules = data;
    });

    this.trajetId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.trajetId) {
      this.isEditMode = true;
      this.trajetService.get(this.trajetId).subscribe(trajet => {
        this.trajetForm.patchValue(trajet);
      });
    }
  }

  onSubmit() {
    if (this.trajetForm.invalid) return;

    const trajet = this.trajetForm.value;
    
    if (this.isEditMode && this.trajetId) {
      trajet.id = this.trajetId;
      this.trajetService.update(trajet).subscribe(() => {
        this.router.navigate(['/trajets']);
      });
    } else {
      this.trajetService.create(trajet).subscribe(() => {
        this.router.navigate(['/trajets']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/trajets']);
  }
}
