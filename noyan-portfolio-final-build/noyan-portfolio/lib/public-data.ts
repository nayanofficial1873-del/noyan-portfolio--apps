import { createClient } from '@supabase/supabase-js';
import { initialItems, type Item } from './data';
export async function getPortfolioItems():Promise<Item[]> {
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key) return initialItems.map((x,i)=>({...x,id:'demo-'+i}));
 const supabase=createClient(url,key);
 const {data,error}=await supabase.from('portfolio_items').select('*').eq('published',true).order('sort_order');
 if(error||!data?.length) return initialItems.map((x,i)=>({...x,id:'demo-'+i}));
 return data as Item[];
}
