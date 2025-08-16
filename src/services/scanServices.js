import { supabase } from '../config.js';

export async function saveScan({ userId, targetType, targetValue, scanData, riskScore }) {
  const { data, error } = await supabase
    .from('scans')
    .insert([
      {
        user_id: userId || null,
        target_type: targetType,
        target_value: targetValue,
        scan_data: scanData,
        risk_score: riskScore
      }
    ])
    .select();

  if (error) throw error;
  return data[0];
}
