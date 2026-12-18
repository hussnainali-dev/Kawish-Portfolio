import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RootRoutingModule } from './root-routing.module';
import { RootComponent } from './root.component';

@NgModule({
  imports: [BrowserModule, BrowserAnimationsModule, RootRoutingModule],
  declarations: [RootComponent],
  bootstrap: [RootComponent]
})
export class RootModule {}
