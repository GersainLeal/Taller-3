import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Game } from '../interfaces/games.interface';
import { GamesService } from './games.service';

describe('GamesService', () => {
  let service: GamesService;
  let httpMock: HttpTestingController;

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
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });

    service = TestBed.inject(GamesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse correctamente', () => {
    expect(service).toBeTruthy();
  });

  it('getAllGames debería realizar una petición GET y retornar juegos', () => {
    service.getAllGames().subscribe((games) => {
      expect(games).toEqual(mockGames);
      expect(games.length).toBe(1);
    });

    const req = httpMock.expectOne('https://api.codetabs.com/v1/proxy?quest=https://www.freetogame.com/api/games');
    expect(req.request.method).toBe('GET');
    req.flush(mockGames);
  });
});
