// What the player expects of its engine that Hermes leaves to the app: random ids (uuid) come from expo-crypto.
import { getRandomValues, randomUUID } from 'expo-crypto'

const g = globalThis as { crypto?: Partial<Crypto> }
g.crypto ??= {}
g.crypto.getRandomValues ??= getRandomValues as Crypto['getRandomValues']
g.crypto.randomUUID ??= randomUUID as Crypto['randomUUID']
