import { capabilities } from "../data/capabilities";
import { skills } from "../data/skills";

/** Every technology, with its evidence. */
export const technologies = skills.flatMap(({ items }) => items);

export const isBackedBy = (technology: string, place: string) =>
  technologies.some(
    ({ name, evidence }) => name === technology && evidence?.places?.includes(place),
  );

/** The way back, from a place to the technologies that were used there. */
export const getTechnologiesOf = (place: string) =>
  technologies.filter(({ evidence }) => evidence?.places?.includes(place)).map(({ name }) => name);

/** The way back, from a place to everything it proves. */
export const getCapabilitiesOf = (place: string) =>
  capabilities.filter(({ proofs }) => proofs.some((proof) => proof.place === place));
