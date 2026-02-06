import { Component, inject, input, output, viewChild } from "@angular/core";
import { map, take } from "rxjs";
import { ZodType } from 'zod';
import { LocalFileService } from "../services/local-file.service";
import { CsvBuilder } from "../../../../utils/csv-builder";

/**
 * Composant bouton permettant de charger et parser un fichier CSV local.
 *
 * @example
 * <app-csv-upload-button 
 * [schema]="myProductSchema" 
 * (dataLoaded)="onDataLoaded($event)"
 * ></app-csv-upload-button>
 */
@Component({
    selector: 'app-csv-upload-button',
    template:`
    <input
      #fileInput
      type="file"
      accept=".csv"

      (change)="onFileSelected($event)"
    />

    <button 
      (click)="triggerFileInput()"
      class="btn-upload" 
      type="button">
      📂 Importer un fichier CSV
    </button>
    `,
    styles: [`
    .btn-upload {
      padding: 0.5rem 1rem;
      cursor: pointer;
    }
  `]
})
export class CsvUploadButton<T>{
  private readonly localFileService = inject(LocalFileService);

  /** Référence locale à l'élément input file caché */
  private readonly fileInput = viewChild.required<HTMLInputElement>('fileInput')

  /** Le schéma Zod utilisé pour valider et typer les lignes du CSV */
  public schema = input.required<ZodType<T>>();

  // Outputs
  /** Événement émis une fois le CSV parsé et validé */
  public dataLoaded = output<T[]>();

  /**
   * Déclenche le clic sur l'input file caché.
   */
  public triggerFileInput(): void {
    this.fileInput().click();
  }

  /**
   * Gère la sélection du fichier, lance la lecture et la transformation via le Builder.
   * @param {Event} event - L'événement DOM de changement de fichier.
   */
  public onFileSelected(event: Event): void {
    const element = event.target as HTMLInputElement;
    const files = element.files;

    if (files && files.length > 0) {
      const file = files[0];

      // Flux déclaratif : Fichier -> Texte -> Objets -> Emit
      this.localFileService.readTextFromFile(file).pipe(
        take(1), // On se désabonne automatiquement après la première émission
        map((csvContent) => CsvBuilder.buildFromCsv<T>(csvContent, this.schema()))
      ).subscribe({
        next: (data) => {
          this.dataLoaded.emit(data);
          // Reset de l'input pour permettre de re-sélectionner le même fichier si besoin
          element.value = ''; 
        },
        error: (err) => console.error('Erreur lors de la lecture du fichier', err)
      });
    }
  }
}