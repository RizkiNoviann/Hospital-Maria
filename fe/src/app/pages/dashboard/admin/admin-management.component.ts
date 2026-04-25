import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-management.component.html'
})
export class AdminManagementComponent {
  users = [
    {
      initial: 'SJ',
      name: 'Dr. Sarah Jenkins',
      department: 'Cardiology',
      email: 's.jenkins@sanctuary.org',
      role: 'Doctor',
      createdAt: 'Oct 12, 2023'
    },
    {
      initial: 'MR',
      name: 'Marcus Reynolds',
      department: 'Operations',
      email: 'm.reynolds@sanctuary.org',
      role: 'Admin',
      createdAt: 'Nov 05, 2023'
    },
    {
      initial: 'EL',
      name: 'Elena Lin',
      department: 'Front Desk',
      email: 'e.lin@sanctuary.org',
      role: 'Receptionist',
      createdAt: 'Jan 18, 2024'
    }
  ];
}
