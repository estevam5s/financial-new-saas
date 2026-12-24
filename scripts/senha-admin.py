#!/usr/bin/env python3
"""Cria a conta do administrador (ou troca a senha) no FinFlow e no Controle de Investimentos.

Os dois usam o mesmo Supabase da VPS, então a mesma conta entra nos dois.
A senha é pedida numa janela do macOS: não aparece na tela, no histórico nem no processo.
A chave de serviço nunca sai da VPS. O acesso é guardado, cifrado, no portal.
Uso:  python3 scripts/senha-admin.py [--testar]
"""
import base64, json, os, subprocess, sys

EMAIL, NOME = 'contato@estevamsouza.com.br', 'Estevam Souza'
SISTEMAS = [('eb229254-9cc2-4869-ad05-a6e8c3732906', 'https://financial.sysresearch.com.br/login'),
            ('74d2394e-b564-474d-8f07-ae44379fb4bb', 'https://investimentos.sysresearch.com.br/login')]
SSH = ['ssh', '-i', os.path.expanduser('~/.ssh/nexodesk-vps'), '-o', 'BatchMode=yes', 'root@77.216.203.35']

CONTA = r'''
let t="";process.stdin.on("data",d=>t+=d).on("end",async()=>{try{
const e=JSON.parse(t),K=process.env.SUPABASE_SERVICE_KEY,U=process.env.SUPABASE_URL+"/auth/v1/admin/users",H={apikey:K,Authorization:"Bearer "+K,"content-type":"application/json"};
const r=await fetch(U+"?per_page=1000",{headers:H});if(!r.ok)throw 0;const u=(await r.json()).users.find(x=>x.email===e.email);
if(e.testar){console.log("ok");return}
const p=await fetch(u?U+"/"+u.id:U,{method:u?"PUT":"POST",headers:H,body:JSON.stringify({...(u?{}:{email:e.email,user_metadata:{nome:e.nome}}),password:e.senha,email_confirm:true})});
if(!p.ok)throw 0;console.log("ok")}catch{process.exit(1)}})
'''
PORTAL = r'''
const {Client}=require("pg"),k=require("crypto");let t="";process.stdin.on("data",d=>t+=d).on("end",async()=>{try{
const e=JSON.parse(t),K=Buffer.from(process.env.CRED_KEY||"","hex");if(K.length!==32)throw 0;
const c=new Client({connectionString:process.env.DATABASE_URL});await c.connect();
for(const [id,login] of e.sistemas){const s=await c.query("select 1 from systems where id=$1",[id]);if(!s.rows[0])throw 0;if(e.testar)continue;
const iv=k.randomBytes(12),g=k.createCipheriv("aes-256-gcm",K,iv),x=Buffer.concat([g.update(e.senha,"utf8"),g.final()]),cifra=Buffer.concat([iv,g.getAuthTag(),x]);
const u=await c.query("update credentials set secret=$1,login_url=$2,updated_at=now() where system_id=$3 and username=$4",[cifra,login,id,e.email]);
if(!u.rowCount)await c.query("insert into credentials(system_id,label,username,secret,login_url,notes) values($1,$2,$3,$4,$5,$6)",[id,"Administrador",e.email,cifra,login,""]);}
console.log("ok");await c.end()}catch{process.exit(1)}})
'''


def janela(texto):
    r = subprocess.run(['osascript', '-e', f'text returned of (display dialog "{texto}" default answer "" with hidden answer with title "FinFlow e Investimentos" buttons {{"Cancelar", "Continuar"}} default button "Continuar")'], capture_output=True, text=True)
    if r.returncode:
        sys.exit('Cancelado. Nada foi alterado.')
    return r.stdout.rstrip('\n')


def na_vps(conteiner, js, dados):
    b = base64.b64encode(js.encode()).decode()
    r = subprocess.run(SSH + [f"docker exec -i {conteiner} node -e \"eval(Buffer.from('{b}','base64').toString())\""],
                       input=json.dumps(dados), capture_output=True, text=True, timeout=60)
    return r.returncode == 0 and r.stdout.strip() == 'ok'


conta = lambda d: na_vps('supabase_supabase-studio-1', CONTA, {'email': EMAIL, 'nome': NOME, **d})
portal = lambda d: na_vps('portal-sistemas', PORTAL, {'email': EMAIL, 'sistemas': SISTEMAS, **d})
if not conta({'testar': True}):
    sys.exit('O Supabase da VPS não respondeu. Nada foi alterado.')
if not portal({'testar': True}):
    sys.exit('O portal não respondeu. Nada foi alterado.')
if '--testar' in sys.argv:
    sys.exit('Tudo certo: Supabase e portal respondem. Nada foi alterado.')
senha = janela('Senha do administrador (12 caracteres ou mais):')
if len(senha) < 12:
    sys.exit('Senha curta demais. Nada foi alterado.')
if senha != janela('Repita a senha:'):
    sys.exit('As senhas são diferentes. Nada foi alterado.')
if not conta({'senha': senha}):
    sys.exit('O Supabase recusou. Nada foi alterado.')
print('Conta pronta no FinFlow e no Controle de Investimentos.')
print('Acesso guardado no portal.' if portal({'senha': senha}) else 'O portal falhou: guarde o acesso por lá, na tela Acessos.')
