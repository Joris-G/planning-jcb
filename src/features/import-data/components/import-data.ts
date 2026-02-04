import { Component, computed, signal } from '@angular/core';
import { CsvUploadButton } from './csv-upload-button';
import { Affaire, AffaireSchema } from '../../../models/affaire.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-affaire-importer',
  template: `
  <app-csv-upload-button [schema]="affaireSchema" (dataLoaded)="onAffaireDataLoaded($event)"></app-csv-upload-button>
  <div class="m-4">
    <h1>Top 10 délai client en retard</h1>
    @for(affaire of topTenAffaires(); track affaire.codeOf){
        <div>
            <span>{{affaire.numeroAffaire}} </span> <span>{{affaire.delaiClient | date : 'dd/MM/yyyy'}}</span>
        </div>
    }
  </div>
  `,
  imports:[
    CsvUploadButton, DatePipe
  ]
})
export class AffaireImporterComponent {
    protected readonly affaireSchema = AffaireSchema;
    protected affaires= signal<Affaire[]>([]);
    protected topTenAffaires = computed(() => this.affaires().slice(0, 10));
    
    onAffaireDataLoaded(loadedAffaires:Affaire[]){
        this.affaires.set(loadedAffaires
        .filter(a => a.delaiClient && !isNaN(a.delaiClient.getTime()) && a.delaiClient.getTime() !== 0)
        .sort((a,b)=> a.delaiClient!.getTime() - b.delaiClient!.getTime())
        )
    }

}