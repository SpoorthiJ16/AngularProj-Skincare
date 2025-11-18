import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { HomeComponent } from './home/home.component';
import { CureskinComponent } from './cureskin/cureskin.component';
import { OilyComponent } from './oily/oily.component';
import { DryComponent } from './dry/dry.component';
import { AcneComponent } from './acne/acne.component';
import { NormalComponent } from './normal/normal.component';
import { ShopComponent } from './shop/shop.component';
import { ExploreComponent } from './explore/explore.component';
import { CartComponent } from './cart/cart.component';
import { ContactComponent } from './contact/contact.component';
import { ClientFeedbackComponent } from './client-feedback/client-feedback.component';

const routes: Routes = [{path:'login',component:LoginComponent},
{path:'signup',component:SignupComponent},
{path:'home',component:HomeComponent},
{path:'cureskin',component:CureskinComponent},
{path:'oily',component:OilyComponent},
{path:'dry',component:DryComponent},
{path:'acne',component:AcneComponent},
// {path:'normal',component:NormalComponent},
{path:'shop',component:ShopComponent},
{path:'explore',component:ExploreComponent},
{path:'cart',component:CartComponent},
{path:'client-feedback',component:ClientFeedbackComponent},
{path:'normal/:skinType',component:NormalComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
