import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideArrowRight,
  LucideSparkles,
} from '@lucide/angular';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, LucideArrowRight, LucideSparkles],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {}