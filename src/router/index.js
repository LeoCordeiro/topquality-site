import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import ComoFunciona from '@/pages/ComoFunciona.vue'
import SejaParceiro from '@/pages/SejaParceiro.vue'
import SolicitarOrcamento from '@/pages/SolicitarOrcamento.vue'
import PoliticaPrivacidade from '@/pages/PoliticaPrivacidade.vue'
import PoliticaTermosDeUso from '@/pages/PoliticaTermosDeUso.vue'
import PoliticaRepasse from '@/pages/PoliticaRepasse.vue'
import Sobre from '@/pages/Sobre.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/sobre', component: Sobre },
  { path: '/como-funciona', component: ComoFunciona },
  { path: '/parceiro', component: SejaParceiro },
  { path: '/solicitar', component: SolicitarOrcamento },
  { path: '/privacidade', component: PoliticaPrivacidade },
  { path: '/termos', component: PoliticaTermosDeUso },
  { path: '/politica-repasse', component: PoliticaRepasse },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() { return { top: 0 } }
})

export default router
