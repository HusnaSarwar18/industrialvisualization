import { IndustrialUnit, District, IndustrialSector } from './types';

const districts: District[] = ['Lahore', 'Faisalabad', 'Sialkot', 'Gujranwala', 'Multan', 'Rawalpindi', 'Sheikhupura', 'Kasur', 'Sargodha', 'Sahiwal'];
const sectors: IndustrialSector[] = ['Textiles', 'Leather', 'Sports Goods', 'Surgical', 'Chemicals', 'Food Processing', 'Automotive', 'Electronics', 'Construction', 'Pharmaceuticals'];

const generateMockData = (count: number): IndustrialUnit[] => {
  return Array.from({ length: count }).map((_, i) => {
    const district = districts[Math.floor(Math.random() * districts.length)];
    const sector = sectors[Math.floor(Math.random() * sectors.length)];
    const id = `UNIT-${10000 + i}`;
    
    return {
      id,
      name: `${sector} ${['Enterprises', 'Industries', 'Solutions', 'Works', 'Manufacturing'][Math.floor(Math.random() * 5)]} ${i + 1}`,
      district,
      tehsil: `${district} City`,
      division: district === 'Lahore' || district === 'Sheikhupura' || district === 'Kasur' ? 'Lahore' : 
                district === 'Faisalabad' ? 'Faisalabad' :
                district === 'Multan' ? 'Multan' :
                district === 'Rawalpindi' ? 'Rawalpindi' : 'Other',
      sector,
      address: `${Math.floor(Math.random() * 500)} Industrial Estate, Phase ${Math.floor(Math.random() * 5) + 1}, ${district}`,
      contactPerson: `Manager ${i + 1}`,
      phone: `+92-300-${Math.floor(1000000 + Math.random() * 9000000)}`,
      category: ['Small', 'Medium', 'Large'][Math.floor(Math.random() * 3)] as any,
      status: Math.random() > 0.1 ? 'Active' : 'Closed',
      dataSource: 'Punjab Industries Directory Baseline',
      verificationStatus: ['Raw', 'Standardized', 'Assigned', 'Verified', 'Revisit', 'Duplicate'][Math.floor(Math.random() * 6)] as any,
      gpsStatus: Math.random() > 0.4 ? 'Captured' : 'Pending',
      duplicateRisk: Math.random() > 0.8 ? 'High' : Math.random() > 0.6 ? 'Medium' : 'Low',
      workforceBand: ['1-10', '11-50', '51-200', '201-500', '500+'][Math.floor(Math.random() * 5)] as any,
      productType: `${sector} Components`,
      lastUpdated: '2024-03-10',
      coordinates: {
        lat: 31.5204 + (Math.random() - 0.5) * 2,
        lng: 74.3587 + (Math.random() - 0.5) * 2
      }
    };
  });
};

export const MOCK_UNITS = generateMockData(150);
