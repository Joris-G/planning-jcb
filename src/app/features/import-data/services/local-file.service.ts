import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

/**
 * Service dédié à la manipulation et la lecture de fichiers locaux sélectionnés par l'utilisateur.
 * @service
 */
@Injectable({
  providedIn: 'root'
})
export class LocalFileService {

  /**
   * Lit le contenu d'un fichier local sous forme de texte.
   * Utilise l'API FileReader native encapsulée dans un Observable.
   *
   * @param {File} file - L'objet fichier sélectionné par l'utilisateur.
   * @returns {Observable<string>} Le contenu textuel du fichier.
   */
  public readTextFromFile(file: File): Observable<string> {
    return new Observable<string>((observer) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const content = e.target?.result as string;
        observer.next(content);
        observer.complete();
      };

      reader.onerror = (e) => {
        observer.error(e);
      };

      reader.readAsText(file);
    });
  }
}