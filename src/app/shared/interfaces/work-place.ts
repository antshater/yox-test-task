export interface WorkPlace {
  id: number;
  lat: number;
  lng: number;
}

export interface WorkPlaceResponse {
  active: WorkPlace[];
  totalCount: number;
}
