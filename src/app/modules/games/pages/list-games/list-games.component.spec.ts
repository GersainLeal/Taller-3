import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { Game } from '../../interfaces/games.interface';
import { TableGamesComponent } from '../../components/table-games/table-games.component';
import { GamesService } from '../../services/games.service';
import { ListGamesComponent } from './list-games.component';
import { SharedModule } from '../../../shared/shared-module';

describe('ListGamesComponent', () => {
  let component: ListGamesComponent;
  let fixture: ComponentFixture<ListGamesComponent>;
  let gamesService: GamesService;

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
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, SharedModule],
      declarations: [ListGamesComponent, TableGamesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ListGamesComponent);
    component = fixture.componentInstance;
    gamesService = TestBed.inject(GamesService);
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería llamar a getAllGames al iniciar', () => {
    const spyGetAllGames = jest.spyOn(gamesService, 'getAllGames').mockReturnValue(of(mockGames));
    fixture.detectChanges();
    expect(spyGetAllGames).toHaveBeenCalled();
  });

  it('debería asignar los juegos recibidos del servicio', () => {
    jest.spyOn(gamesService, 'getAllGames').mockReturnValue(of(mockGames));
    fixture.detectChanges();
    expect(component.games).toEqual(mockGames);
  });

  it('debería pasar los juegos al componente table-games', () => {
    jest.spyOn(gamesService, 'getAllGames').mockReturnValue(of(mockGames));
    fixture.detectChanges();

    const tableComponent = fixture.debugElement
      .query(By.directive(TableGamesComponent))
      .componentInstance;

    expect(tableComponent.games).toEqual(mockGames);
  });

  it('debería manejar el error cuando falla getAllGames', () => {
    component.games = [];
    const errorResponse = new Error('Error al cargar juegos');

    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(gamesService, 'getAllGames').mockReturnValue(throwError(() => errorResponse));

    fixture.detectChanges();

    expect(gamesService.getAllGames).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith(errorResponse);
    expect(component.games.length).toBe(0);
  });
});
