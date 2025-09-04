export class MapaDTO {
  id: string;
  nombre: string;
  descripcion: string;
  ubicaciones: { id: string; nombre: string; lat: number; lng: number }[];
}