
import React from 'react';
import { PincodeInfo } from '../types';

interface PincodeCardProps {
  info: PincodeInfo;
  onClick?: (info: PincodeInfo) => void;
}

const PincodeCard: React.FC<PincodeCardProps> = ({ info, onClick }) => {
  return (
    <div 
      onClick={() => onClick?.(info)}
      className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            {info.officeName}
          </h3>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <i className="fas fa-location-dot text-gray-400"></i>
            {info.taluk}, {info.district}
          </p>
        </div>
        <span className="bg-blue-50 text-blue-700 font-mono font-bold px-3 py-1 rounded-lg text-lg">
          {info.pincode}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-50">
        <div>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">State</p>
          <p className="text-sm font-medium text-gray-700">{info.state}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Delivery Status</p>
          <span className={`text-xs px-2 py-0.5 rounded-full inline-block mt-1 font-semibold ${
            info.deliveryStatus.toLowerCase().includes('delivery') 
              ? 'bg-green-100 text-green-700' 
              : 'bg-red-100 text-red-700'
          }`}>
            {info.deliveryStatus}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PincodeCard;
