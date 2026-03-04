import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared-module';
import { TableCountriesComponent } from './components/table-countries/table-countries.component';
import { CountriesRoutingModule } from './countries-routing-module';
import { CountriesComponent } from './countries.component';
import { ListCountriesComponent } from './pages/list-countries/list-countries.component';

@NgModule({
  declarations: [
    CountriesComponent,
    ListCountriesComponent,
    TableCountriesComponent,
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    SharedModule,
    CountriesRoutingModule,
  ]
})
export class CountriesModule { }
