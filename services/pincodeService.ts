
import { PincodeInfo } from '../types';
import { fetchPincodeData, fetchStates } from './geminiService';

export async function searchPincodes(query: string): Promise<PincodeInfo[]> {
  if (!query) return [];
  return await fetchPincodeData(query);
}

export async function getPincodesByState(stateName: string): Promise<PincodeInfo[]> {
  if (!stateName) return [];
  return await fetchPincodeData(`All post offices in ${stateName} state`);
}

export async function getUniqueStates(): Promise<string[]> {
  return await fetchStates();
}
