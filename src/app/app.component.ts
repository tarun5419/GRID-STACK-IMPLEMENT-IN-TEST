import { NgFor, NgIf, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { GridStack } from 'gridstack';
import { GridstackComponent } from './gridstack/gridstack.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, NgIf, NgFor, NgStyle, GridstackComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'splitscreen';
  numSplits: number = 2;  // Default number of splits

  rows: number = 2;   // Default number of rows
  columns: number = 2; // Default number of columns

    // Function to generate the CSS for grid-template-rows or grid-template-columns
    generateGridTemplate(count: number): string {
      return `repeat(${count}, 1fr)`;  // This will make equal divisions
    }
}
