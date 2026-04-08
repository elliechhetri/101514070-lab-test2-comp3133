import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HarryPotterService } from '../../services/harry-potter';
import { Character } from '../../models/character.model';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';

@Component({
  selector: 'app-characterfilter',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule, MatSelectModule, MatFormFieldModule,
    MatProgressSpinnerModule, MatIconModule, MatButtonModule, MatOptionModule
  ],
  templateUrl: './characterfilter.html',
  styleUrl: './characterfilter.css'
})
export class CharacterfilterComponent implements OnInit {
  houses = ['Gryffindor', 'Slytherin', 'Hufflepuff', 'Ravenclaw'];
  selectedHouse = new FormControl('Gryffindor');
  characters = signal<Character[]>([]);
  loading = signal<boolean>(false);
  error = signal<string>('');

  constructor(private hpService: HarryPotterService, private router: Router) {}

  ngOnInit(): void {
    this.fetchByHouse('Gryffindor');
  }

  onHouseChange(house: string): void {
    this.fetchByHouse(house);
  }

  fetchByHouse(house: string): void {
    this.loading.set(true);
    this.error.set('');
    this.hpService.getCharactersByHouse(house).subscribe({
      next: (data) => {
        this.characters.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load characters for this house.');
        this.loading.set(false);
      }
    });
  }

  onCharacterClick(character: Character): void {
    this.hpService.setSelectedCharacter(character);
    this.router.navigate(['/character', character.id]);
  }

  getHouseBadgeClass(house: string): string {
    return house?.toLowerCase() || '';
  }
}
