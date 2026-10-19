import { METRICS_ENDPOINT } from "@/config/constant";
import { error } from "node_modules/@base-ui/react/avatar/image/AvatarImageDataAttributes";

export const fetchSystemMetrics = async()=>{
    const response = await fetch(METRICS_ENDPOINT)


    if( !response.ok){
        throw new Error(`Metrics API failed: HTTP ${response.status}`)
    }

    const result = await result.json();

    if (result.success === 'false'){
        throw new Error(result.message || 'unable to find system metrics' )
    }

    const data = result.data ?? result;



    return {
        cpu:Number(data.cpu) ||0,
        ram:Number(data.ram) || 0,
        disk:Number(data.disk) || 0,
        gpu_3d: data.gpu_3d ==null ? null : Number(data.gpu_3d),
        alerts:Array.isArray(data.alerts) ? data.alerts : [],
        status:data.status || 'Normal'
    }
}