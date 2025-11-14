import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { VehiculeService } from '../../services/vehicule.service';

@Component({
  selector: 'app-vehicule-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './vehicule-form.html',
  styleUrl: './vehicule-form.scss',
  standalone: true
})
export class VehiculeForm implements OnInit {
  vehiculeForm: FormGroup;
  isEditMode = false;
  vehiculeId?: number;

  constructor(
    private fb: FormBuilder,
    private vehiculeService: VehiculeService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.vehiculeForm = this.fb.group({
      matricule: ['', Validators.required],
      marque: ['', Validators.required],
      model: ['', Validators.required],
      capacite: [0, [Validators.required, Validators.min(1)]],
      status: ['available', Validators.required]
    });
  }

  ngOnInit() {
    this.vehiculeId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.vehiculeId) {
      this.isEditMode = true;
      this.vehiculeService.get(this.vehiculeId).subscribe(vehicule => {
        this.vehiculeForm.patchValue(vehicule);
      });
    }
  }

  onSubmit() {
    if (this.vehiculeForm.invalid) return;

    const vehicule = this.vehiculeForm.value;
    
    if (this.isEditMode && this.vehiculeId) {
      vehicule.id = this.vehiculeId;
      this.vehiculeService.update(vehicule).subscribe(() => {
        this.router.navigate(['/vehicules']);
      });
    } else {
      this.vehiculeService.create(vehicule).subscribe(() => {
        this.router.navigate(['/vehicules']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/vehicules']);
  }
}
