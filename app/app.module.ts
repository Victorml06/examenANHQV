import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { VecinoListComponent } from './components/vecino-list/vecino-list.component';
import { JuntaComponent } from './components/junta/junta.component';
import { PMayusculaPipe } from './pipes/p-mayuscula.pipe';
import { DGritarDirective } from './directives/d-gritar.directive';

@NgModule({
  declarations: [
    AppComponent,
    VecinoListComponent,
    JuntaComponent,
    PMayusculaPipe,
    DGritarDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
