import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';

@NgModule({
  declarations: [Navbar, Footer],
  imports: [RouterModule],
  exports: [Navbar, Footer],
})
export class LayoutModule {}