import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tech-icon',
  templateUrl: './tech-icon.component.html',
  styleUrls: ['./tech-icon.component.css']
})
export class TechIconComponent {
  @Input() iconKey = 'dotnet';
}
