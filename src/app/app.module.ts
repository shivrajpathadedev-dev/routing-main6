import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ProductDashboardComponent } from './component/product-dashboard/product-dashboard.component';
import { HomeComponent } from './component/home/home.component';
import { GetConfirmComponent } from './component/get-confirm/get-confirm.component';
import { ProductComponent } from './component/product-dashboard/product/product.component';
import { ProductFormComponent } from './component/product-dashboard/product-form/product-form.component';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatDialogModule} from '@angular/material/dialog';
import {MatChipsModule} from '@angular/material/chips';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FairsDashboardComponent } from './component/fairs-dashboard/fairs-dashboard.component';
import { FairsCardComponent } from './component/fairs-dashboard/fairs-card/fairs-card.component';
import { FairsDetailsComponent } from './component/fairs-dashboard/fairs-details/fairs-details.component';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './component/navbar/navbar.component';
import { AuthComponent } from './component/auth/auth.component';
import { HttpClientModule } from '@angular/common/http';
import { PageNotFoundComponent } from './component/page-not-found/page-not-found.component';
import { UsersDashboardComponent } from './component/users-dashboard/users-dashboard.component';
import { UserComponent } from './component/users-dashboard/user/user.component';
import { UserFormComponent } from './component/users-dashboard/user-form/user-form.component';


@NgModule({
  declarations: [
    AppComponent,
    ProductDashboardComponent,
    NavbarComponent,
    HomeComponent,
    GetConfirmComponent,
    ProductComponent,
    ProductFormComponent,
    FairsDashboardComponent,
    FairsCardComponent,
    FairsDetailsComponent,
    AuthComponent,
    PageNotFoundComponent,
    UsersDashboardComponent,
    UserComponent,
    UserFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
     MatSnackBarModule,
    MatDialogModule,
      MatButtonModule,
    MatIconModule,
    MatCardModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    HttpClientModule,
    MatChipsModule,
    MatProgressSpinnerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
