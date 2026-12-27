import bpy,sys,math,random
from mathutils import Vector
A='/home/user/I.P.T.CH/assets/material-lab/'
esc,var,W,H,S,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),sys.argv[6]
alto=H>W
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.render.engine='CYCLES';c=sc.cycles
c.samples=S;c.use_denoising=True;c.max_bounces=6;c.use_adaptive_sampling=True
sc.render.resolution_x,sc.render.resolution_y=W,H
sc.render.image_settings.file_format='PNG';sc.render.filepath=out
sc.view_settings.view_transform='Khronos PBR Neutral'
def look(l):
    try: sc.view_settings.look=l
    except Exception as e: print(e)
import os;sc.view_settings.exposure=float(os.environ.get('EXPO','0'))
random.seed(7+var)
def hexa(h):
    r=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(((x+.055)/1.055)**2.4 if x>.04 else x/12.92 for x in r)+(1,)
def mat(col,metal=0,rough=.6,bump=0,esc_=20,emit=0,img=None,rep=1,tinte=0,var_=0,sss=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=next(x for x in n if x.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=hexa(col);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough
    if emit: b.inputs['Emission Color'].default_value=hexa(col);b.inputs['Emission Strength'].default_value=emit
    tc=n.new('ShaderNodeTexCoord')
    if img:
        t=n.new('ShaderNodeTexImage');t.image=bpy.data.images.load(img);t.extension='MIRROR';mp=n.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(rep,rep,rep)
        l.new(tc.outputs['UV'],mp.inputs[0]);l.new(mp.outputs[0],t.inputs[0]);src=t.outputs[0]
        if tinte:
            mx=n.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=tinte;mx.inputs[7].default_value=hexa(col);l.new(src,mx.inputs[6]);src=mx.outputs[2]
        l.new(src,b.inputs['Base Color']);bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.5;bp.inputs['Distance'].default_value=.02;l.new(t.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal'])
    elif bump or var_:
        nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=esc_;nz.inputs['Detail'].default_value=8;l.new(tc.outputs['Object'],nz.inputs['Vector'])
        if bump:
            bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.02;l.new(nz.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal'])
        if var_:
            r=n.new('ShaderNodeMapRange');r.inputs[3].default_value=max(0,rough-var_);r.inputs[4].default_value=rough+var_;l.new(nz.outputs[0],r.inputs[0]);l.new(r.outputs[0],b.inputs['Roughness'])
    return m
def bevel(o,w=.02,s=3):
    x=o.modifiers.new('b','BEVEL');x.width=w;x.segments=s;return o
def caja(p,d,m,bv=.015):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=bpy.context.object;o.scale=d;bpy.ops.object.transform_apply(location=False,rotation=False);o.data.materials.append(m)
    return bevel(o,bv) if bv else o
def luz(t,p,e,col='#ffffff',tam=1,mira=(0,0,1.6),ang=None):
    d=bpy.data.lights.new('l',t);d.energy=e;d.color=hexa(col)[:3];o=bpy.data.objects.new('l',d);sc.collection.objects.link(o);o.location=p
    if t=='AREA': d.size=tam
    elif t=='SUN': d.angle=tam
    else: d.shadow_soft_size=tam
    if t=='SPOT': d.spot_size=ang or 1;d.spot_blend=.6
    o.rotation_euler=(Vector(mira)-Vector(p)).to_track_quat('-Z','Y').to_euler();return o
def mundo(col,f,hdr=None,rot=0):
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;n=w.node_tree.nodes;l=w.node_tree.links;b=next(x for x in n if x.type=='BACKGROUND');b.inputs[0].default_value=hexa(col);b.inputs[1].default_value=f
    if hdr:
        t=n.new('ShaderNodeTexEnvironment');t.image=bpy.data.images.load(hdr);tc=n.new('ShaderNodeTexCoord');mp=n.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(0,0,rot);l.new(tc.outputs['Generated'],mp.inputs[0]);l.new(mp.outputs[0],t.inputs[0]);l.new(t.outputs[0],b.inputs[0])
def camara(p,mira,mm):
    d=bpy.data.cameras.new('c');d.lens=mm;d.sensor_fit='HORIZONTAL';o=bpy.data.objects.new('c',d);sc.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(mira)-Vector(p)).to_track_quat('-Z','Y').to_euler();sc.camera=o;return o
def texto(t,fuente,alto_,p,ex,m,ancho=None,peso=None,esp=1):
    cu=bpy.data.curves.new('t','FONT');cu.body=t;cu.font=bpy.data.fonts.load(fuente);cu.align_x='CENTER';cu.size=alto_;cu.space_character=esp;cu.extrude=ex;cu.bevel_depth=.012;cu.offset=peso or 0
    o=bpy.data.objects.new('t',cu);sc.collection.objects.link(o);o.rotation_euler=(math.pi/2,0,0);o.location=p;cu.materials.append(m)
    bpy.context.view_layer.update()
    if ancho: k=ancho/o.dimensions.x;o.scale=(k,k,1)
    return o
def malla(v,f,m,suave=True,uv=None):
    me=bpy.data.meshes.new('x');me.from_pydata(v,[],f);o=bpy.data.objects.new('x',me);sc.collection.objects.link(o);me.materials.append(m)
    if uv:
        u=me.uv_layers.new();[setattr(u.data[l.index],'uv',uv[l.vertex_index]) for l in me.loops]
    if suave: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def tubo(pts,r,m,cerrado=False):
    cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=10;cu.resolution_u=24;s=cu.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for b,p in zip(s.bezier_points,pts): b.co=p;b.handle_left_type=b.handle_right_type='AUTO'
    s.use_cyclic_u=cerrado;o=bpy.data.objects.new('c',cu);sc.collection.objects.link(o);cu.materials.append(m);return o
def tela(nx,ny,fn,m,rep=1):
    v=[];uv=[];f=[]
    for j in range(ny+1):
        for i in range(nx+1): u,w=i/nx,j/ny;v.append(fn(u,w));uv.append((u,w))
    for j in range(ny):
        for i in range(nx): a=j*(nx+1)+i;f.append((a,a+1,a+nx+2,a+nx+1))
    return malla(v,f,m,uv=uv)
NOM=['POLO','VARSITY','HOODIE'][var]

if esc=='jornada':
    F='/home/user/decorado/Aleo-900.ttf'
    pared=mat(['#ece6d6','#0d7d56','#e6e2d8'][var],rough=.85,bump=.25,esc_=45);zoc=mat(['#109c6b','#efe8d8','#109c6b'][var],rough=.38,bump=.12,esc_=30);piso=mat('#9aa39b',rough=.22,var_=.12,esc_=6)
    caja((0,.25,3.2),(20,.5,6.4),pared,0);caja((0,-.02,.55),(20,.06,1.1),zoc,.01);caja((0,-.05,1.13),(20,.09,.05),mat('#d8a631',metal=.0,rough=.4),.008)
    caja((0,-6,-.1),(24,13,.2),piso,0);tela(400,2,lambda u,w:((u-.5)*20,-(1.5 if alto else [2.0,2.9,2.9][var])+w*(1.6 if alto else [2.1,3,3][var]),(6.0 if alto else 5.0)+.055*math.sin(u*20*math.tau/.42)-.25*(1-w)),mat('#c3cac9',metal=.8,rough=.4));[caja((x,-.7 if alto else [-.95,-1.4,-1.4][var],5.72 if alto else 4.72),(.09,1.5 if alto else [2.0,3,3][var],.16),mat('#6f7a78',metal=.6,rough=.5)) for x in(-6,-3,0,3,6)]
    letra=mat(['#f4b81c','#fbf6ea','#f4b81c'][var],rough=.35)
    import os
    if os.environ.get('SINLETRA'): pass
    elif alto: L=texto(NOM,F,1,(0,-.16,4.3),.12,letra,ancho=3.15)
    else: L=texto(NOM,F,1,(0,-.16,1.72),.13,letra,ancho=[8.4,8.55,8.55][var],esp=[1.42,1.12,1.12][var])
    if not alto and var==0 and not os.environ.get('SINLETRA'): L.scale=(L.scale[0],L.scale[1]*1.05,1)
    # calado: celosía de bloques, a un lado y como filtro del sol
    def celosia(cx,cy,cz,nx,nz,t,m,rot=None):
        ob=[]
        for i in range(nx):
            for k in range(nz):
                x=(i-(nx-1)/2)*t;z=(k-(nz-1)/2)*t
                for d,s in(((x-t/2,0,z),(.045,.2,t)),((x,0,z-t/2),(t,.2,.045))): ob.append((d,s,0))
                q=t*.31
                for sx in(1,-1):
                    for sz in(1,-1): ob.append(((x+sx*q/1.0*.5*1.15,0,z+sz*q*.5*1.15),(q*1.62,.2,.045),sx*sz*math.pi/4))
        v=[];f=[]
        for p,s,a in ob:
            b=len(v)
            for X in(-.5,.5):
                for Y in(-.5,.5):
                    for Z in(-.5,.5):
                        xx,zz=X*s[0],Z*s[2];v.append((p[0]+xx*math.cos(a)+zz*math.sin(a),Y*s[1],p[2]-xx*math.sin(a)+zz*math.cos(a)))
            f+=[tuple(b+i for i in q_) for q_ in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3))]
        o=malla(v,f,m,False);o.location=(cx,cy,cz)
        if rot: o.rotation_euler=rot
        return o
    blo=mat('#e4dccb',rough=.8,bump=.3,esc_=40)
    if not alto: celosia(5.0,-1.6,2.45,4,11,.46,blo,(0,0,math.radians(-28)));caja((-4.75,-1.9,2.5),(.42,.42,5),zoc,.03)
    d=[Vector((-.62,-.72,.42)),Vector((.88,-.62,.26)),Vector((.5,-1,.9))][var].normalized();t=Vector((0,0,2.1))
    import os
    if var<2 and not os.environ.get('LIMPIO'):
        g=celosia(*(t+d*5.5+Vector((-1.5 if var==0 else 1.7,0,-.2))),8,9,.46,blo);g.rotation_euler=d.to_track_quat('Y','Z').to_euler()
        # rama: hojas sueltas fuera de cuadro que dejan sombra
        hv=[];hf=[];lat=d.cross(Vector((0,0,1))).normalized();up=lat.cross(d)
        cen=t+d*4+lat*(-1.9 if var==0 else 1.7)*(-1 if var==0 else 1)+up*1.3
        for r in range(5):
            a0=random.uniform(2.6,4.4);
            for k in range(22):
                s=k/22*2.4;pp=cen+lat*math.cos(a0)*s+up*(math.sin(a0)*s-.12*s*s)
                for sg in(1,-1):
                    a=a0+sg*.85;L_=.5*(1-k/26);q=pp+lat*math.cos(a)*L_+up*math.sin(a)*L_-up*.1;n=(lat*-math.sin(a)+up*math.cos(a))*.028;b=len(hv);hv+=[tuple(pp-n),tuple(q),tuple(pp+n)];hf.append((b,b+1,b+2))
        malla(hv,hf,mat('#2d5a2a'),False)
    if var==0: mundo('#c4e0ff',.8);luz('SUN',d*10,8,'#ffe9bd',.012,(0,0,0))
    if var==1: mundo('#a8b8e4',.75);luz('SUN',d*10,8,'#ffc288',.012,(0,0,0))
    if var==2:
        mundo('#16306e',.22);luz('SPOT',(.35 if not alto else 0,-3.4,4.7 if not alto else 5.6),1700 if not alto else 2300,'#ffd08a',.25,(.35 if not alto else 0,0,1.7 if not alto else 2.7),1.3)
        for x in(-4.6,4.6): luz('SPOT',(x,-1.0,4.8),260,'#ffc67a',.05,(x*.95,-.1,0),1.0)
        luz('AREA',(-8,-6,3),160,'#3f7dff',3);luz('AREA',(8,-7,2),90,'#2fd08a',3)
    c.max_bounces=5
    camara((0,-9.2,1.75),(0,0,2.0),36) if not alto else camara((0,-9.2,1.9),(0,0,2.35),92)

if esc=='desfile':
    cols=['#109c6b','#ffffff','#f8c60e'];ms=[mat(x,rough=.36,bump=.05,esc_=120) for x in cols];fl=mat('#d9b04a',rough=.5,bump=.9,esc_=60);oro=mat('#e8b24a',metal=1,rough=.2)
    mundo('#2f78dd',1.0);d=Vector((-.5,-.75,.8)) if var!=1 else Vector((.7,-.6,.55));luz('SUN',d*10,[4.2,5,3.6][var],['#fff1d2','#ffd49a','#fff6e6'][var],.01,(0,0,0))
    def bandera(x,y,h,an,al,m,fase,lado):
        am=.24
        def fn(u,w):
            k=u;return(x+lado*(.04+u*an*.95),y+am*k*(1.1*math.sin(u*7+fase+w*1.7)+.5*math.sin(u*13+fase*2-w*3)),h-al*(1-w)-.18*u*u*al*.4+.04*k*math.sin(u*9+fase))
        tela(70,50,fn,m);tela(70,3,lambda u,w:(lambda p:(p[0],p[1]-.004,p[2]-.09+.0*u))(fn(u,(w-.02)*.05)),fl);tubo([(x,y,h-9),(x,y,h-4),(x,y,h+.12)],.035,oro);bpy.ops.mesh.primitive_uv_sphere_add(radius=.09,location=(x,y,h+.18),segments=32,ring_count=16);o=bpy.context.object;o.data.materials.append(oro);bpy.ops.object.shade_smooth()
    for fila in range(7):
        y=-1.2+fila*1.5;sep=[1.75,1.5,1.55][var]+fila*[.12,-.05,.02][var]
        for l in(-1,1):
            for j in range(2):
                x=l*(sep+j*[1.75,1.9,1.35][var])-(.85 if var!=2 else 0);al=[1.6,1.35,3.0][var];h=[2.35,1.7,3.4][var]+fila*[.85,.8,.55][var]+[0,j*1.0,j*.35][var]
                bandera(x,y,h,1.75 if var!=2 else 1.1,al,ms[(fila+j+(0 if l>0 else (0 if var else 1)))%3],fila*1.3+j+l,l if var==2 else 1)
    camara((0,-8.5,.6),(0,0,1.95 if not alto else 2.6),34 if not alto else 52)

if esc=='taller':
    ac=mat('#aeb6b8',metal=1,rough=.36,bump=.15,esc_=14,var_=.16);osc=mat('#39423f',metal=1,rough=.42,bump=.3,esc_=20,var_=.15);maq=mat('#2f7d5c',rough=.32,bump=.12,esc_=25);lat=mat('#d9a23c',metal=1,rough=.24,bump=.12,esc_=30);tor=mat('#8a9190',metal=1,rough=.3)
    for i in range(-5,6):
        for k in range(4):
            caja((i*1.6,.1+random.uniform(-.03,.03),.7+k*1.45),(1.56,.12,1.41),ac if (i+k)%3 else osc,.02)
            for a in(-.68,.68):
                for b in(-.6,.6): bpy.ops.mesh.primitive_cylinder_add(radius=.045,depth=.06,vertices=6,location=(i*1.6+a,-.0,.7+k*1.45+b),rotation=(math.pi/2,0,0));bevel(bpy.context.object,.008);bpy.context.object.data.materials.append(tor)
    def eng(p,R,n,gr,m,giro=0):
        v=[];pr=[]
        for i in range(n):
            for a,r in((0,.86),(.22,.86),(.32,1),(.68,1),(.78,.86)): t=2*math.pi*(i+a)/n+giro;pr.append((math.cos(t)*R*r,math.sin(t)*R*r))
        N=len(pr);q=.62*R
        ins=[(math.cos(math.atan2(b,a))*q,math.sin(math.atan2(b,a))*q) for a,b in pr]
        for y in(-gr/2,gr/2): v+=[(a,y,b) for a,b in pr]+[(a,y,b) for a,b in ins]
        f=[]
        for i in range(N):
            j=(i+1)%N;f+=[(i,j,N+j,N+i),(2*N+i,3*N+i,3*N+j,2*N+j),(i,2*N+i,2*N+j,j),(N+i,N+j,3*N+j,3*N+i)]
        o=malla(v,f,m,False);o.location=p;bevel(o,.02)
        for k in range(5):
            t=2*math.pi*k/5+giro;b=caja((0,0,0),(q*1.02,gr*.6,.17*R),m,.03);b.location=(p[0]+math.cos(t)*q*.55,p[1],p[2]+math.sin(t)*q*.55);b.rotation_euler=(0,-t,0)
        bpy.ops.mesh.primitive_cylinder_add(radius=.24*R,depth=gr*1.3,vertices=64,location=p,rotation=(math.pi/2,0,0));bevel(bpy.context.object,.02);bpy.context.object.data.materials.append(m)
    k_=1 if not alto else .42
    eng((-3.9*k_,-.25,[3.9,.75,3.95][var]+(1.0 if alto else 0)),1.55,22,.34,maq);eng((4.0*k_,-.25,[.75,3.7,.8][var]),1.25,17,.3,lat,.1);eng((5.2,-.2,[3.6,1.0,3.7][var]),.8,13,.3,tor)
    caja((0,-6,-.1),(24,13,.2),mat('#4b524f',rough=.2,var_=.14,esc_=5),0)
    texto(NOM,'f/SairaStencil.ttf',1,(0,-.5,2.05 if not alto else 3.4),.05,mat('#f2f4ee',metal=.2,rough=.35),ancho=[6.6,7.6,7.6][var] if not alto else 3.15)
    mundo('#0b1416',.35);luz('AREA',(0,-5,6.5),[260,380,300][var],['#cfe6ff','#ffb765','#d9ffe9'][var],3)
    luz('POINT',(.1,-.75,1.75),[420,330,300][var],['#9fd0ff','#ff9a3c','#b7ffda'][var],.12)
    luz('AREA',(-7,-5,2.5),160,['#ffb35c','#5fa8ff','#ffd27a'][var],2);luz('AREA',(7,-5,2.5),160,['#ffd9a0','#ffc48a','#ffe2b0'][var],2)
    camara((0,-9.2,1.7),(0,0,2.0 if not alto else 2.4),36 if not alto else 92)

if esc=='laton':
    lat=mat('#f3c765',metal=1,rough=.16,bump=.02,esc_=8,var_=.05);pla=mat('#e9ebea',metal=1,rough=.12)
    def campana(p,R,L,m,rot=(0,0,0)):
        n=96;ns=60;v=[];f=[]
        for s in range(ns+1):
            t=s/ns;r=R*(.13+.87*(1-t)**3.6) if t<1 else R*.13;y=t*L
            if s==0: pass
            for i in range(n): a=2*math.pi*i/n;v.append((r*math.cos(a),y,r*math.sin(a)))
        for s in range(ns):
            for i in range(n): j=(i+1)%n;f.append((s*n+i,s*n+j,(s+1)*n+j,(s+1)*n+i))
        o=malla(v,f,m);o.location=p;o.rotation_euler=rot
        bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=R*.018,major_segments=160,minor_segments=20,rotation=(math.pi/2,0,0),location=(0,0,0));q=bpy.context.object;q.data.materials.append(m);bpy.ops.object.shade_smooth();q.parent=o
    if var==0: campana((0,.2,1.9),2.75,6,lat);[campana((x,2.6,z),1.9,5,lat,(0,0,-x*.05)) for x,z in((-4.6,3.2),(4.6,3.2),(-4.8,-.4),(4.8,-.4))]
    if var==1:
        for i in range(9):
            r=.17+.05*(i%3);z=-.6+i*.62;x=2.9+.35*((i*2)%3)
            tubo([(-9,.6+i%2*.5,z),(x,.6+i%2*.5,z),(x+.75,.6+i%2*.5,z+.31),(x,.6+i%2*.5,z+.62),(-9,.6+i%2*.5,z+.62)],r,lat if i%4!=2 else pla)
            for a in(-2.6,-.4,1.8): bpy.ops.mesh.primitive_cylinder_add(radius=r*1.22,depth=.28,vertices=64,location=(a+i%2*.4,.6+i%2*.5,z),rotation=(0,math.pi/2,0));bevel(bpy.context.object,.03);bpy.context.object.data.materials.append(pla if i%2 else lat);bpy.context.object.data.polygons.foreach_set('use_smooth',[True]*len(bpy.context.object.data.polygons))
    if var==2:
        for i in range(5):
            for k in range(4): campana(((i-2)*2.15+(k%2)*1.07,.4+random.uniform(0,.5),-.4+k*1.75),1.02,2.6,lat if (i+k)%4 else pla)
    mundo('#ffffff',[1.3,1.25,1.2][var],'/tmp/w/studio.exr',[.4,1.6,2.6][var])
    caja((0,7,2),(40,.2,20),mat(['#0f3b2a','#7a1f2b','#123a5c'][var],rough=.7),0)
    luz('AREA',(-5,-7,6),700,'#fff2d8',2.5);luz('AREA',(6,-6,0),420,['#7fe0b0','#ff9f6e','#8fc7ff'][var],2)
    camara((0,-9.2,1.9),(0,0,1.9),38 if not alto else 78)

if esc=='trama':
    M=[('04-twill-cream.webp','#f0a91e',.95),('04-twill-cream.webp','#ffffff',0),('/tmp/w/terry.png','#8ff0c0',.3)][var]
    m=mat(M[1],rough=.75,img=M[0] if M[0][0]=='/' else A+M[0],rep=2.2 if var<2 else 2.6,tinte=M[2])
    if var==2:
        im=bpy.data.images[0];
    def fn(u,w):
        x=(u-.5)*13;z=(w-.5)*9+1.9;a=[.5,-.35,.9][var];s=x*math.cos(a)+z*math.sin(a);q=z*math.cos(a)-x*math.sin(a)
        c_=min(1,(abs(x)/3.2)**2+(abs(z-1.9)/3)**2)
        return(x,.9-(.25+.75*c_)*(.55*math.sin(s*1.25+.5*math.sin(q*.8))+.16*math.sin(s*3.1+q*.9+1)),z)
    tela(420,300,fn,m)
    hilo=mat(['#0f5a37','#d9a02b','#f3c44a'][var],rough=.45,bump=.6,esc_=60)
    def sup(x,z): return fn(x/13+.5,(z-1.9)/9+.5)[1]
    for f_ in range(3):
        for i in range(-9,10):
            z0=[4.0,.1,-.7][f_]+.0;a=[-.14,.2,.1][f_];x0=i*.8;x1=x0+.52;z=lambda x:z0+a*x
            tubo([(x0-.03,sup(x0,z(x0))+.12,z(x0)),(x0+.06,sup(x0+.06,z(x0))-.09,z(x0)),((x0+x1)/2,sup((x0+x1)/2,z((x0+x1)/2))-.13,z((x0+x1)/2)),(x1-.06,sup(x1-.06,z(x1))-.09,z(x1)),(x1+.03,sup(x1,z(x1))+.12,z(x1))],.062,hilo)
    mundo('#dfe8ff',.35);luz('SUN',[(-8,-4,5),(8,-4,4),(-7,-4,-1)][var],[4.6,4.4,5][var],['#fff0cf','#ffd9a8','#e8fff4'][var],.05,(0,0,0));luz('AREA',(0,-6,2),120,'#ffffff',3)
    camara((0,-9.2,1.9),(0,0,1.9),38 if not alto else 78)
if esc=='satin':
    sc.render.film_transparent=True;m=mat('#109c6b',rough=.3,bump=.03,esc_=90);fl=mat('#d9b04a',metal=.4,rough=.45,bump=.9,esc_=50)
    def fn(u,w):
        x=(u-.5)*7;z=(w-.5)*8;p=min(1,u*6)*min(1,(1-u)*6)
        return(x+.12*math.sin(w*9+u*3),.42*math.sin(x*2.1+.8*math.sin(z*.55)+z*.35)+.15*math.sin(x*5.3-z*.8),z)
    tela(320,200,fn,m)
    for a,b in((-.022,0.004),(.996,1.022)): tela(3,300,lambda u,w:fn(a+(b-a)*u+.004*math.sin(w*420),w),fl)
    mundo('#dff0ff',.5);luz('SUN',(-6,-6,5),5,'#fff0d0',.03,(0,0,0));luz('AREA',(5,-6,-2),200,'#ffffff',3);camara((0,-9.2,0),(0,0,0),38)
bpy.ops.render.render(write_still=True)
