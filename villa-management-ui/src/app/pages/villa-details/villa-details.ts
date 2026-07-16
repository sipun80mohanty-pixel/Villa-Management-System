import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { VillaService } from '../../services/villa.service';

@Component({
  selector: 'app-villa-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './villa-details.html',
  styleUrl: './villa-details.css'
})
export class VillaDetails implements OnInit {

  villa: any;

  constructor(
    private route: ActivatedRoute,
    private villaService: VillaService
  ) {}

  ngOnInit(): void {

  console.log("ngOnInit called");

  const id = Number(this.route.snapshot.paramMap.get('id'));

  console.log("Id =", id);

  this.villaService.getVillaById(id).subscribe({
    next: (res) => {
      console.log("API Response:", res);
      this.villa = res;
      console.log("Villa =", this.villa);
    },
    error: (err) => {
      console.log(err);
    }
  });
  }
}