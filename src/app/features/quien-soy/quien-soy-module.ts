import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QuienSoyRoutingModule } from './quien-soy-routing-module';
import { QuienSoy } from './quien-soy/quien-soy';

@NgModule({
  declarations: [QuienSoy],
  imports: [CommonModule, QuienSoyRoutingModule],
})
export class QuienSoyModule {}