import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html'
})
export class AdminDashboardComponent {
  stats = [
    { label: 'Total Patients Today', value: '124', detail: '+12% from yesterday' },
    { label: 'Active Queues', value: '5', detail: 'Departments' },
    { label: 'Average Wait Time', value: '18 mins', detail: 'Across all queues' },
    { label: 'Staff Online', value: '12 / 15', detail: 'Current shift' }
  ];

  departmentStatus = [
    { department: 'Cardiology', team: 'Dr. Hayes and Team', queue: 14, waitTime: '25m' },
    { department: 'Pediatrics', team: 'Dr. Lin and Team', queue: 8, waitTime: '12m' },
    { department: 'General Practice', team: 'Dr. O\'Connor and Team', queue: 4, waitTime: '5m' }
  ];

  alerts = [
    {
      title: 'Delay Warning',
      message: 'Cardiology is experiencing higher than normal wait times.',
      time: '10 mins ago'
    },
    {
      title: 'Staff Update',
      message: 'Dr. Lin returned from break. Pediatrics queue is resuming normally.',
      time: '45 mins ago'
    },
    {
      title: 'System Info',
      message: 'Weekly maintenance is scheduled for Sunday at 2 AM.',
      time: '2 hours ago'
    }
  ];
}
