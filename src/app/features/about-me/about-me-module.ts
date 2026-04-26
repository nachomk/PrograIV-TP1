import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AboutMeRoutingModule } from './about-me-routing-module';
import { AboutMe } from './about-me/about-me';

@NgModule({
  declarations: [AboutMe],
  imports: [CommonModule, AboutMeRoutingModule],
})
export class AboutMeModule {}
