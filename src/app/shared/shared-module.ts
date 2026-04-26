import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppButton } from './components/app-button/app-button';
import { AppInput } from './components/app-input/app-input';
import { AppAlert } from './components/app-alert/app-alert';
import { AppModal } from './components/app-modal/app-modal';

@NgModule({
  declarations: [AppButton, AppInput, AppAlert, AppModal],
  imports: [CommonModule],
  exports: [AppButton, AppInput, AppAlert, AppModal],
})
export class SharedModule {}
