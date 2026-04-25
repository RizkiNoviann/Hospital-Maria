import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { LoginComponent } from './pages/login/login.component';
import { AdminComponent } from './pages/dashboard/admin/admin.component';
import { AdminDashboardComponent } from './pages/dashboard/admin/admin-dashboard.component';
import { AdminManagementComponent } from './pages/dashboard/admin/admin-management.component';
import { DoctorComponent } from './pages/dashboard/doctor/doctor.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'admin',
    component: AdminComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'management', component: AdminManagementComponent }
    ]
  },
  { path: 'dashboard/doctor', component: DoctorComponent },
];