import { Component, OnInit, signal, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HarryPotterService } from '../../services/harry-potter';
import { Character } from '../../models/character.model';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-characterdetails',
  standalone: true,
  imports: [
    MatCardModule, MatIconModule,
    MatButtonModule, MatProgressSpinnerModule, MatDividerModule
  ],
  templateUrl: './characterdetails.html',
  styleUrl: './characterdetails.css'
})
export class CharacterdetailsComponent implements OnInit {
  @Input() characterId?: string;
  character = signal<Character | null>(null);
  loading = signal<boolean>(true);
  error = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hpService: HarryPotterService
  ) {}

  ngOnInit(): void {
    const cached = this.hpService.selectedCharacter();
    const id = this.characterId || this.route.snapshot.paramMap.get('id');
    if (cached && cached.id === id) {
      this.character.set(cached);
      this.loading.set(false);
    } else if (id) {
      this.fetchCharacter(id);
    } else {
      this.error.set('No character ID provided.');
      this.loading.set(false);
    }
  }

  fetchCharacter(id: string): void {
    this.loading.set(true);
    this.hpService.getCharacterById(id).subscribe({
      next: (data: any) => {
        const char = Array.isArray(data) ? data[0] : data;
        this.character.set(char);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load character details.');
        this.loading.set(false);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/characters']);
  }

  getHouseClass(house: string): string {
    return house?.toLowerCase() || 'no-house';
  }
}
