/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type IndustrialSector = 
  | 'Textiles' 
  | 'Leather' 
  | 'Sports Goods' 
  | 'Surgical' 
  | 'Chemicals' 
  | 'Food Processing' 
  | 'Automotive' 
  | 'Electronics' 
  | 'Construction' 
  | 'Pharmaceuticals';

export type District = 
  | 'Lahore' 
  | 'Faisalabad' 
  | 'Sialkot' 
  | 'Gujranwala' 
  | 'Multan' 
  | 'Rawalpindi' 
  | 'Sheikhupura' 
  | 'Kasur' 
  | 'Sargodha' 
  | 'Sahiwal';

export type RecordStatus = 
  | 'Raw' 
  | 'Standardized' 
  | 'Assigned' 
  | 'Verified' 
  | 'Revisit' 
  | 'Duplicate' 
  | 'Closed';

export interface IndustrialUnit {
  id: string;
  name: string;
  district: District;
  tehsil: string;
  division: string;
  sector: IndustrialSector;
  address: string;
  contactPerson: string;
  phone: string;
  category: 'Small' | 'Medium' | 'Large';
  status: 'Active' | 'Closed' | 'Under Construction';
  dataSource: 'Punjab Industries Directory Baseline' | 'Field Census 2024';
  verificationStatus: RecordStatus;
  gpsStatus: 'Captured' | 'Pending' | 'Invalid';
  assignedTeam?: string;
  duplicateRisk: 'Low' | 'Medium' | 'High';
  workforceBand: '1-10' | '11-50' | '51-200' | '201-500' | '500+';
  productType: string;
  coordinates?: { lat: number; lng: number };
  lastUpdated: string;
}

export const DISTRICTS: District[] = [
  'Lahore', 'Faisalabad', 'Sialkot', 'Gujranwala', 'Multan', 
  'Rawalpindi', 'Sheikhupura', 'Kasur', 'Sargodha', 'Sahiwal'
];

export const SECTORS: IndustrialSector[] = [
  'Textiles', 'Leather', 'Sports Goods', 'Surgical', 'Chemicals', 
  'Food Processing', 'Automotive', 'Electronics', 'Construction', 'Pharmaceuticals'
];
