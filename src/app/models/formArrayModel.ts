export interface formArrayModelReq {
  id: string;
  FirstName: string;
  MiddleName: string;
  LastName: string;
  FullName: string;
  Birth: string;
  Religion: string;
  Nationality: string;
  Gender: string;
  MaritalStatus: string;
  Country: CountryModelReq;
  Pincode: string;
  State: string;
  City: string;
  Address: string;
  Date: string | null;
  Description: string;
  Skills: string[];
}

export interface CountryModelReq {
  name: string;
  code: string;
}
