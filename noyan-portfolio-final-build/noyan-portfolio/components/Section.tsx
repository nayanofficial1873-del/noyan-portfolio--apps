import type { ReactNode } from "react";
export default function Section({id,eyebrow,title,children}:{id:string;eyebrow?:string;title:string;children:ReactNode}) {
 return <section id={id} className="section"><div className="container"><div className="section-head">{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2></div>{children}</div></section>
}
