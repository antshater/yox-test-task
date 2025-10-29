export interface Requisition {
  role: string;
  active: boolean;
  workPlace: {
    place: string;
    location: string;
  },
  candidates: {
    active: number,
    available: number
  }
}
