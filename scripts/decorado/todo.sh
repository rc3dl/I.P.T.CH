cd /home/user/decorado
f(){ EXPO=$2 v/bin/python set.py jornada $1 $3 $4 36 salida/$5.png >/dev/null 2>&1; echo $5; }
f 1 -0.8 800 450 q1
for t in "2000 1125 c" "1000 1852 m"; do set -- $t
f 0 -1.1 $1 $2 0$3-con; LIMPIO=1 f 0 -1.1 $1 $2 0$3; f 1 -0.8 $1 $2 1$3-con; LIMPIO=1 f 1 -0.8 $1 $2 1$3; f 2 -0.3 $1 $2 2$3; done; echo FIN
