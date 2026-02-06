import { Component, input } from "@angular/core";
import { Affaire } from "../../../models/affaire.model";
import { TableModule } from 'primeng/table';
import { ProgressBarModule } from 'primeng/progressbar';
import { DatePipe } from "@angular/common";

@Component({
    selector:'app-affaire-table',
    imports:[
        TableModule,ProgressBarModule,DatePipe,
    ],
    template:`
    <p-table [value]="affaireDatas()" [tableStyle]="{ 'min-width': '50rem' }">
                <ng-template #header>
                    <tr>
                        <th>Client</th>
                        <th>Projet</th>
                        <th>Affaire</th>
                        <th>Avancement</th>
                        <th>Retard</th>
                        <th>Délai Client</th>
                        <th>Délai Interne</th>
                    </tr>
                </ng-template>
                <ng-template #body let-affaire>
                    <tr>
                        <td>{{ affaire.etat }}</td>
                        <td>{{ affaire.projetClipper }}</td>
                        <td>{{ affaire.numeroAffaire }}</td>
                        <td>
                            <p-progressbar [value]="arrondi(affaire.avancementOf*100)"  />
                        </td>
                        <td>{{ affaire.delaiClient | date : "dd/MM/yyyy"}}</td>
                        <td>{{ affaire.delaiClient | date : "dd/MM/yyyy"}}</td>
                        <td>{{ affaire.delaiInterne | date : "dd/MM/yyyy"}}</td>
                    </tr>
                </ng-template>
            </p-table>
    `
})
export class AffaireTable{
    affaireDatas = input.required<Affaire[]>();
    arrondi(nb: number):number{
        return Math.round(nb);
    }
}