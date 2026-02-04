import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AffaireImporterComponent } from '../features/import-data/components/import-data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AffaireImporterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('planning-jcb');
}
