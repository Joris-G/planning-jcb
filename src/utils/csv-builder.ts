import { ZodType } from 'zod';

/**
 * Classe utilitaire pour transformer des données CSV en objets typés.
 * @class CsvBuilder
 */
export class CsvBuilder {

  /**
   * Transforme une chaîne CSV brute en un tableau d'objets validés par Zod.
   *
   * @template T Le type de l'objet de sortie.
   * @param {string} csvContent - Le contenu brut du fichier CSV.
   * @param {ZodSchema<T>} schema - Le schéma Zod pour valider chaque ligne.
   * @param {string} [delimiter=';'] - Le séparateur de colonnes (défaut : virgule).
   * @returns {T[]} Un tableau d'objets validés.
   * @throws {Error} Si le format du CSV est invalide ou si le parsing échoue.
   */
  public static buildFromCsv<T>(csvContent: string, schema: ZodType<T>, delimiter: string = ';'): T[] {
    if (!csvContent) {
      return [];
    }

    const lines = csvContent.split('\n').filter(line => line.trim() !== '');
    
    if (lines.length < 2) {
      throw new Error('Le fichier CSV doit contenir au moins une ligne d\'en-tête et une ligne de données.');
    }

    // Extraction des en-têtes (nettoyage des espaces et retours chariot)
    const headers = lines[0].split(delimiter).map(h => h.trim());
    
    const dataLines = lines.slice(1);

    return dataLines.map((line, index) => {
      const values = line.split(delimiter).map(v => v.trim());
      const rawObject: Record<string, any> = {};

      headers.forEach((header, i) => {
        // On associe la valeur à la clé de l'en-tête
        // Note: Assure-toi que les headers du CSV correspondent aux clés du Zod Schema
        rawObject[header] = values[i];
      });

      // Validation et parsing via Zod
      const result = schema.safeParse(rawObject);

      if (!result.success) {
        console.error(`Erreur de validation à la ligne ${index + 2}:`, result.error);
        // On peut choisir de throw une erreur ou de retourner null (et filtrer ensuite)
        // Ici, pour l'exemple, on retourne null et on filtrera
        return null; 
      }

      return result.data;
    }).filter((item): item is T => item !== null);
  }
}