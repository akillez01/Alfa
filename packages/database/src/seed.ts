import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main(){
  await prisma.role.upsert({ where:{name:'Admin'}, create:{name:'Admin'}, update:{} });
  await prisma.productCategory.create({ data:{ name:'Kits Starlink' } }).catch(()=>{});
  await prisma.aiAgent.createMany({ data:[
    { name:'Agente de Atendimento WhatsApp', scope:'atendimento comercial' },
    { name:'Agente de Propostas', scope:'geração de propostas com aprovação humana' }
  ]}).catch(()=>{});
}
main().finally(()=>prisma.$disconnect());
