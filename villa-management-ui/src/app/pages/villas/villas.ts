import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { VillaService } from '../../services/villa.service';

@Component({
  selector: 'app-villas',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './villas.html',
  styleUrl: './villas.css'
})
export class Villas implements OnInit {

  villaList: any[] = [];
  allVillas: any[] = [];
  searchText: string = '';

  constructor(private villaService: VillaService) {}

  ngOnInit(): void {
    this.loadVillas();
  }

  loadVillas() {

    this.villaService.getAllVillas().subscribe({

      next: (res: any) => {

        this.allVillas = res;
        this.villaList = res;

        console.log(this.villaList);

      },

      error: (err) => {
        console.log(err);
      }

    });

  }

  searchVilla() {

    if (this.searchText.trim() === '') {

      this.villaList = this.allVillas;
      return;

    }

    this.villaList = this.allVillas.filter((villa: any) =>
      villa.name.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }

  deleteVilla(id: number) {

    if (confirm('Are you sure you want to delete this villa?')) {

      this.villaService.deleteVilla(id).subscribe({

        next: () => {
          alert('Villa Deleted Successfully');
          this.loadVillas();
        },
        error: (err) => {
          console.log(err);
        }
      });
    }
  }
}