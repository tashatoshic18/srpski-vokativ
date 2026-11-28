export interface VokativOpcije {
  /** true: vraća samo prvo ime u vokativu ("Milošu"), bez prezimena. */
  samoIme?: boolean;
}
/** Vokativ imena: vokativ('Milica') -> 'Milice', vokativ('Miloš Petrović') -> 'Milošu Petroviću'. */
export declare function vokativ(ime: string | null | undefined, opcije?: VokativOpcije): string;
/** Engleski naziv iste funkcije. */
export declare const vocative: typeof vokativ;
/** Pozdrav sa imenom u vokativu: pozdrav('Milica') -> 'Zdravo, Milice'. */
export declare function pozdrav(ime: string | null | undefined, rec?: string): string;
export default vokativ;
