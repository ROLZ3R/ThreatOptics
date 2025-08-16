import { createClient } from '@supabase/supabase-js';
import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const HIBP_API_KEY = process.env.HIBP_API_KEY;
export const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);
