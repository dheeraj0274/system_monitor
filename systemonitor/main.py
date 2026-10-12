import psutil
import time
import os
import wmi
import subprocess

from flask import Flask , jsonify

app = Flask(__name__)
CPU_LIMIT=85
RAM_LIMIT=80
DISK_LIMIT=90



def get_gpu_usage():
    try:
        command = [
            "powershell",
            "-NoProfile",
            "-Command",
            "$c = Get-Counter '\\GPU Engine(*)\\Utilization Percentage' "
            "-ErrorAction SilentlyContinue; "
            "if ($c) { "
            "$c.CounterSamples | "
            "Where-Object { $_.InstanceName -match 'engtype_3D' } | "
            "Measure-Object -Property CookedValue -Sum | "
            "Select-Object -ExpandProperty Sum "
            "}"
        ]

        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=10
        )

        output = result.stdout.strip()

        if result.returncode != 0 or not output:
            return None

        return round(float(output), 1)

    except (subprocess.SubprocessError, ValueError):
        return None



@app.get('/metrics')    

def get_metrics():
    cpu=psutil.cpu_percent(interval=1)
    ram=psutil.virtual_memory()
    disk = psutil.disk_usage("C:\\")
    gpu_usage = get_gpu_usage()
    alerts=[]
    if cpu >= CPU_LIMIT:
          alerts.append("Warning! High CPU Usage")
    if ram.percent>=RAM_LIMIT:
          alerts.append("Warning! High Ram Usage")
    if disk.percent>=DISK_LIMIT:
          alerts.append("Warning! High Disk Usage") 

    return jsonify ({
            "cpu":cpu,
            "ram":ram.percent,
            "disk":disk.percent,
            "gpu_3d":gpu_usage,
            "alerts":alerts,
            "status":(
                "warning"
                if alerts
                else "All monitor resources under limits"
            )
        })
             

   
if __name__ == "__main__":
     app.run(host="127.0.0.1" , port=5000 , debug=False)


