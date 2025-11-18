import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { HomeComponent } from './home/home.component';
import { FormsModule } from '@angular/forms';
import { CureskinComponent } from './cureskin/cureskin.component';
import { OilyComponent } from './oily/oily.component';
import { AcneComponent } from './acne/acne.component';
import { DryComponent } from './dry/dry.component';
import { NormalComponent } from './normal/normal.component';
import { ShopComponent } from './shop/shop.component';
import { ExploreComponent } from './explore/explore.component';
import { CartComponent } from './cart/cart.component';
import { ContactComponent } from './contact/contact.component';
import { SkintypesComponent } from './skintypes/skintypes.component';
import { RoutineService } from './routine.service';
import { SkinTypePipe } from './skin-type.pipe';
import { Router } from '@angular/router';
import { CommentSectionComponent } from './comment-section/comment-section.component';
import { ClientFeedbackComponent } from './client-feedback/client-feedback.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SignupComponent,
    HomeComponent,
    CureskinComponent,
    OilyComponent,
    AcneComponent,
    DryComponent,
    NormalComponent,
    ShopComponent,
    ExploreComponent,
    CartComponent,
    ContactComponent,
    SkintypesComponent,
    SkinTypePipe,
    CommentSectionComponent,
    ClientFeedbackComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule,ReactiveFormsModule],
  providers: [RoutineService],
  bootstrap: [AppComponent],
})
export class AppModule {}
