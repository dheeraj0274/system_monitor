import psutil
import time
import os
import wmi


def get_cpu_usage():
    try:
        w=wmi.WMI(namespace=r"root\CIMV2")
        for gpu in w.Win32_VideoController():
            print("name",gpu.name)
            print("Driver" ,gpu.DriverVersion)
            print('Video Memory',gpu.AdapterRam)
    except Exception as e:
        print("GPU information unavailable:" , e)


count =1
while True:
    os.system('cls' if os.name== 'nt' else 'clear')
    
    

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
    print("Refreshing... press Ctrl+C to stop")
    get_cpu_usage()

    count +=1
    time.sleep(2)
  
  


