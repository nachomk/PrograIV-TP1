import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';

@NgModule({
  declarations: [Footer],
  imports: [Navbar, CommonModule, RouterModule],
  exports: [Navbar, Footer],
})
export class LayoutModule {}