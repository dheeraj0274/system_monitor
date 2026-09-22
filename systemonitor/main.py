import psutil
import time


count =1
while True:
    

    cpu = psutil.cpu_percent(interval=1)
    ram = psutil.virtual_memory()
    disk = psutil.disk_usage('C:\\')
    print('MEASURED FREQUENCY' , count)
    print()
    print('Cpu usage :', cpu , '%')
    print('ram usage :', ram.percent,'%')
    print('disk_usage :',disk.percent,'%')
    print()
  
    count=count+1

    time.sleep(2)



