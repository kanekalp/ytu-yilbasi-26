// components/ui/Ortabahce.js
import TasBina from "@/assets/tasbinakar.svg";
import Yol from "@/assets/karyol.svg";

export default function Ortabahce({ className }) { 
    return (
        <div id="ortabahce" className={className}> 
            <TasBina className="block w-full h-auto"/> 
            <Yol className="block w-full h-auto -mt-px"/> 
        </div>
    )
}