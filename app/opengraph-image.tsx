import { ImageResponse } from "next/og";
export const alt = "Summit Sight — Beyond the summit. Independent creative technology studio.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"65px 76px",background:"#141413",color:"#f1eee7",fontFamily:"sans-serif"}}><div style={{display:"flex",fontSize:24,letterSpacing:5,color:"#c5ad80"}}>SUMMIT SIGHT</div><div style={{display:"flex",flexDirection:"column",fontSize:90,lineHeight:1.04,letterSpacing:-4}}><span>Beyond</span><span style={{color:"#c5ad80"}}>the summit.</span></div><div style={{display:"flex",borderTop:"1px solid #494438",paddingTop:24,fontSize:23,color:"#c3c0b7"}}>Independent creative technology studio</div></div>, size);
}
