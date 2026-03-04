import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared-module';
import { TableGamesComponent } from './components/table-games/table-games.component';
import { GamesRoutingModule } from './games-routing-module';
import { GamesComponent } from './games.component';
import { ListGamesComponent } from './pages/list-games/list-games.component';

@NgModule({
  declarations: [
    GamesComponent,
    ListGamesComponent,
    TableGamesComponent,
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    SharedModule,
    GamesRoutingModule,
  ]
})
export class GamesModule { }
