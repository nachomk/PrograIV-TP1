import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { QuienSoy } from './quien-soy/quien-soy';

const routes: Routes = [
  { path: '', component: QuienSoy },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class QuienSoyRoutingModule {}