export type Item = {id:string; type:string; title:string; data:Record<string,any>; published:boolean; sort_order:number; created_at?:string};
export const initialItems: Omit<Item,'id'>[] = [
 {type:'profile',title:'Profile',published:true,sort_order:0,data:{name:'Mohammad Noyan Chowdhury',role:'AI Automation Specialist',tagline:'Build smarter. Automate better.',intro:'I design practical automation workflows, AI-powered agents, and connected business systems that help teams work smarter.',location:'Bangladesh',availability:'Available for selected projects',email:'your.email@example.com',whatsapp:'',linkedin:'',github:''}},
 ...[
 ['service','AI Agent Development','Task-focused AI agents that connect tools, data, and business processes.'],['service','Workflow Automation','Reliable n8n, Make, and Zapier workflows that reduce repetitive work.'],['service','CRM Automation','Lead routing, follow-ups, pipelines, and GoHighLevel automations.'],['service','API Integration','Connect business apps and services through secure API integrations.'],['service','Business Process Automation','Turn repetitive manual processes into dependable automated systems.'],
 ].map(([type,title,description],i)=>({type,title,published:true,sort_order:i,data:{description}})),
 ...['n8n','GoHighLevel','Make.com','Zapier','REST APIs','Webhooks','AI Agents','CRM Systems'].map((title,i)=>({type:'skill',title,published:true,sort_order:i,data:{level:'',description:''}})),
 ...[
 ['01','Discover','Understand goals, current processes, and constraints.'],['02','Design','Map workflows, integrations, data, and failure paths.'],['03','Build','Develop and connect the automation with safeguards.'],['04','Test & Improve','Validate real scenarios, monitor results, and refine.']
 ].map(([number,title,description],i)=>({type:'process',title,published:true,sort_order:i,data:{number,description}}))
];
