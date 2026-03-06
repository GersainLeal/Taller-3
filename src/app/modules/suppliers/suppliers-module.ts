import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared-module';
import { TableSuppliersComponent } from './components/table-suppliers/table-suppliers.component';
import { ListSuppliersComponent } from './pages/list-suppliers/list-suppliers.component';
import { SuppliersRoutingModule } from './suppliers-routing-module';
import { SuppliersComponent } from './suppliers.component';

@NgModule({
  declarations: [
    SuppliersComponent,
    ListSuppliersComponent,
    TableSuppliersComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    SuppliersRoutingModule,
  ],
})
export class SuppliersModule { }
