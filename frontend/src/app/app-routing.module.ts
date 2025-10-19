import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { HomeComponent } from './pages/home/home.component';
import { BillingComponent } from './pages/billing/billing.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { ClientesComponent } from './pages/clientes/clientes.component';
import { ServiciosComponent } from './pages/servicios/servicios.component';
import { CategoriaServicioComponent } from './pages/categoria-servicio/categoria-servicio.component';
import { AutosComponent } from './pages/autos/autos.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'cliente', component:ClientesComponent},
      { path: 'servicio', component:ServiciosComponent},
      { path: 'categoria', component:CategoriaServicioComponent},
      { path: 'auto', component:AutosComponent},
      { path: 'billing', component: BillingComponent },
      // otras rutas
    ]
  },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
  
 }
