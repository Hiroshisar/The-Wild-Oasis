import { createClient } from "@supabase/supabase-js";
import { Database } from "../utils/types";
export const supabaseUrl = "https://kyuybyqpwiuiewujwhws.supabase.co";
const supabaseKey = "sb_publishable_tZSiPpaDJqSoj7YcpQWPrg_iXb4lUHS";
const supabase = createClient<Database>(supabaseUrl, supabaseKey);

export default supabase;
