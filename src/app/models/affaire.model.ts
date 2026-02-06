import { min } from 'rxjs';
import { z } from 'zod';

/**
 * Nettoie les nombres avec virgules (ex: "0,55" -> 0.55)
 */
const coerceNumber = z.preprocess(
  (val) => {
    if (typeof val === 'string') {
      const cleaned = val.replace(',', '.');
      if (cleaned === '') return 0;
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? 0 : parsed;
    }
    return val;
  },
  z.number().max(1).min(0).nullable());

/**
 * Nettoie les dates au format français "DD/MM/YYYY HH:mm"
 */
const coerceDate = z.preprocess((val) => {
  if (typeof val !== 'string' || val === '') return null;
  // Transformation simple DD/MM/YYYY en format géré par Date()
  const [datePart] = val.split(' ');
  const [day, month, year] = datePart.split('/');
  return new Date(`${year}-${month}-${day}`);
}, z.date().nullable());





export const CsvAffaireSchema = z.object({
  'CODE_AFFAIRE': z.coerce.number(), // Force la conversion en nombre
  'ETAT_AFFAIRE': z.string().max(1),
  'PROJET_CLIPPER': z.string().min(1),
  'CODE_COMMANDE': z.string().min(1),
  'DESCRIPTION_COMMANDE': z.string().min(1),
  'DATE_AFFAIRE': coerceDate,
  'DELAI_CLIENT': coerceDate,
  'DELAI_INTERNE': coerceDate,
  'DATE_LANCEMENT': coerceDate,
//   Ajouter un schema pour valider le code OF 202333 - 001/001 ...
  'CODE_OF': z.string().min(1),
  'PIECE_OF': z.string().min(1),
  'DESIGNATION_OF': z.string(),
  'PREMIER_POINTAGE_OF': coerceDate,
  'DERNIER_POINTAGE_OF': coerceDate,
  'AVANCEMENT_OF': coerceNumber,
});



export const AffaireSchema = CsvAffaireSchema.transform((csvData) => {
  return {
    numeroAffaire: csvData['CODE_AFFAIRE'],
    etat: csvData['ETAT_AFFAIRE'],
    projetClipper: csvData['PROJET_CLIPPER'],
    numeroCommande: csvData['CODE_COMMANDE'],
    descriptionCommande: csvData['DESCRIPTION_COMMANDE'],
    dateOuverture: csvData['DATE_AFFAIRE'],
    delaiClient: csvData['DELAI_CLIENT'],
    delaiInterne: csvData['DELAI_INTERNE'],
    dateLancement: csvData['DATE_LANCEMENT'],
    codeOf: csvData['CODE_OF'],
    codePiece: csvData['PIECE_OF'],
    designation: csvData['DESIGNATION_OF'],
    avancementOf: csvData['AVANCEMENT_OF'],
    premierPointageOf: csvData['PREMIER_POINTAGE_OF'],
    dernierPointageOf: csvData['DERNIER_POINTAGE_OF']
  }
});




/**
 * Type TypeScript inféré à partir du schéma Zod.
 */
export type Affaire = z.infer<typeof AffaireSchema>;