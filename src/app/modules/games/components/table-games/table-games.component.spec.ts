import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Game } from '../../interfaces/games.interface';
import { SharedModule } from '../../../shared/shared-module';
import { TableGamesComponent } from './table-games.component';

describe('TableGamesComponent', () => {
  let component: TableGamesComponent;
  let fixture: ComponentFixture<TableGamesComponent>;

  const mockGames: Game[] = [
    {
      id: 1,
      title: 'Tarisland',
      thumbnail: 'https://www.freetogame.com/g/582/thumbnail.jpg',
      short_description: 'Free to play fantasy MMORPG.',
      game_url: 'https://www.freetogame.com/open/tarisland',
      genre: 'MMORPG',
      platform: 'PC (Windows)',
      publisher: 'Level Infinite',
      developer: 'Level Infinite',
      release_date: '2024-06-22',
      freetogame_profile_url: 'https://www.freetogame.com/tarisland',
    },
    {
      id: 2,
      title: 'Warframe',
      thumbnail: 'https://www.freetogame.com/g/57/thumbnail.jpg',
      short_description: 'Fast-paced cooperative shooter.',
      game_url: 'https://www.freetogame.com/open/warframe',
      genre: 'Shooter',
      platform: 'PC (Windows)',
      publisher: 'Digital Extremes',
      developer: 'Digital Extremes',
      release_date: '2013-03-25',
      freetogame_profile_url: 'https://www.freetogame.com/warframe',
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableGamesComponent],
      imports: [SharedModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TableGamesComponent);
    component = fixture.componentInstance;
    component.games = mockGames;
    fixture.detectChanges();
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería renderizar una tabla', () => {
    const tableElement = fixture.nativeElement.querySelector('table');
    expect(tableElement).toBeTruthy();
  });

  it('debería renderizar una fila por cada juego', () => {
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(mockGames.length);
  });

  it('debería mostrar los datos del juego en cada columna', () => {
    const firstRowCells = fixture.nativeElement.querySelectorAll('tbody tr')[0].querySelectorAll('th, td');

    expect(firstRowCells[0].textContent.trim()).toBe('1');
    expect(firstRowCells[1].textContent.trim()).toBe('Tarisland');
    expect(firstRowCells[2].textContent.trim()).toBe('MMORPG');
    expect(firstRowCells[3].textContent.trim()).toBe('PC (Windows)');
  });
});
