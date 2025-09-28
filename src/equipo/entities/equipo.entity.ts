import { AreasEquipo,} from "../enum/areas-equipo.enum";
import { Integrante } from "./integrante.entity";

export class Equipo {
    constructor(
        public nombreEquipo: string,
        public areasEquipo: AreasEquipo[],
        public integrante: Integrante[],
        public lideres: Integrante[]
    ){}
}
