
export interface PincodeInfo {
  pincode: string;
  officeName: string;
  officeType: string;
  deliveryStatus: string;
  district: string;
  state: string;
  region: string;
  division: string;
  taluk: string;
}

export interface SearchFilters {
  state?: string;
  district?: string;
  pincode?: string;
  query?: string;
}
