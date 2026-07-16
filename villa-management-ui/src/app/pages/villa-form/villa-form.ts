import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VillaService } from '../../services/villa.service';

@Component({
  selector: 'app-villa-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './villa-form.html',
  styleUrl: './villa-form.css'
})
export class VillaForm implements OnInit {

  id = 0;

  villa: any = {
    id: 0,
    name: '',
    occupancy: 0,
    sqft: 0,
    imageUrl: '',
    amenity: '',
    details: '',
    rate: 0
  };

  constructor(
    private villaService: VillaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    if (this.id > 0) {

      this.villaService.getVillaById(this.id).subscribe({

        next: (res) => {
          console.log(res);
          this.villa = res;
        },

        error: (err) => {
          console.log(err);
        }

      });

    }

  }

  saveVilla() {

    if (this.id > 0) {

      // UPDATE
      this.villaService.updateVilla(this.id, this.villa).subscribe({

        next: (res) => {
          console.log(res);
          alert("Villa Updated Successfully");
          this.router.navigate(['/villas']);
        },

        error: (err) => {
          console.log(err);
        }

      });

    } else {

      // CREATE
      this.villaService.createVilla(this.villa).subscribe({

        next: (res) => {
          console.log(res);
          alert("Villa Added Successfully");
          this.router.navigate(['/villas']);
        },

        error: (err) => {
          console.log(err);
        }
      });
    }
  }
}