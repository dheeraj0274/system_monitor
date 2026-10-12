import psutil
import time
import os
import wmi
import subprocess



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

   

count =1
while True:
    os.system('cls' if os.name== 'nt' else 'clear')
    
    
    gpu_usage = get_gpu_usage()
    cpu = psutil.cpu_percent(interval=1)
    ram = psutil.virtual_memory()
    disk = psutil.disk_usage('C:\\')
   
    print("=" * 35)
    print('      SYSTEM MONITOR')
    print("=" * 35)
    print(f"Measurement: {count}")
    print()
    print(f"Cpu usage: {cpu}%")
    print(f"ram usage: {ram.percent}%")
    print(f"disk.percent: {disk.percent}%")
    print("=" * 35)
    if gpu_usage is not None:
      print(f"GPU 3D Usage : {gpu_usage}%")
    else:
      print("GPU 3D Usage : Unavailable")


    print()
    print("-"*42)
    print("ALERTS")
    print("-"*42)


    CPU_LIMIT=85
    RAM_LIMIT=80
    DISK_LIMIT=90
    alerts=[]
    if cpu >= CPU_LIMIT:
       alerts.append("Warning! High CPU Usage")
    if ram.percent>=RAM_LIMIT:
       alerts.append("Warning! High Ram Usage")
    if disk.percent>=DISK_LIMIT:
       alerts.append("Warning! High Disk Usage") 
    if alerts:
       for alert in alerts:
          print(alert)
    else:
       print("All monitored resource under limits")              

    print("Refreshing... press Ctrl+C to stop")


    count +=1
    time.sleep(2)
  
  


