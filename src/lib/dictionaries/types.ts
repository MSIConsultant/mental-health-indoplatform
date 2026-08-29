import { dictionaryId } from './id';

/**
 * The Indonesian dictionary defines the shape. Every other locale must match
 * it exactly — a missing key is a type error, which is the point.
 */
export type Dictionary = typeof dictionaryId;
