import { z } from 'zod';

/**
 * Schéma Zod pour valider une ligne du CSV.
 * @description Définit les contraintes de validation pour un produit.
 */
export const AffaireSchema = z.object({
  numeroAffaire: z.coerce.number(), // Force la conversion en nombre
  etat:z.string().max(1),
  projetClipper: z.string().min(1),
  numeroCommande: z.string().min(1),
  descriptionCommande: z.string().min(1),
  dateOuverture:z.coerce.date(),
  delaiClient:z.coerce.date(),
  delaiInterne:z.coerce.date(),
  dateLancement:z.coerce.date(),
//   Ajouter un schema pour valider le code OF 202333 - 001/001 ...
  codeOf:z.string().min(1),
codePiece:z.string().min(1),
designation: z.string().min(1),
avancementOf:z.coerce.number(),
});

/**
 * Type TypeScript inféré à partir du schéma Zod.
 */
export type Affaire = z.infer<typeof AffaireSchema>;