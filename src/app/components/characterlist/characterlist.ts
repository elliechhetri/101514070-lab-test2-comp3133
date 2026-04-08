import { Component, OnInit, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HarryPotterService } from '../../services/harry-potter';
import { Character } from '../../models/character.model';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-characterlist',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule, MatInputModule, MatFormFieldModule,
    MatProgressSpinnerModule, MatIconModule, MatButtonModule
  ],
  templateUrl: './characterlist.html',
  styleUrl: './characterlist.css'
})
export class CharacterlistComponent implements OnInit {
  characters = signal<Character[]>([]);
  loading = signal<boolean>(true);
  error = signal<string>('');
  searchControl = new FormControl('');

  filteredCharacters = computed(() => {
    const term = this.searchControl.value?.toLowerCase() || '';
    return this.characters().filter(c =>
      c.name.toLowerCase().includes(term) ||
      c.house.toLowerCase().includes(term)
    );
  });

  constructor(private hpService: HarryPotterService, private router: Router) {}

  ngOnInit(): void {
    this.loading.set(true);
    this.hpService.getAllCharacters().subscribe({
      next: (data) => {
        this.characters.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load characters. Please try again.');
        this.loading.set(false);
      }
    });
  }

  onCharacterClick(character: Character): void {
    this.hpService.setSelectedCharacter(character);
    this.router.navigate(['/character', character.id]);
  }
}
