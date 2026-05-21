<template>
  <footer class="footer-wrap">
    <v-container style="max-width:1200px">

      <div class="footer-top">
        <div class="footer-brand">
          <img :src="require('@/assets/logohero.png')" style="height:52px; border-radius:8px; margin-bottom:20px" />
          <p class="footer-brand-desc">
            Plataforma B2B de intermediação entre eventos corporativos
            e fornecedores atacadistas. Conectamos demanda e oferta
            com agilidade, ética e qualidade.
          </p>
        </div>

        <div class="footer-col">
          <div class="footer-col-title">Navegação</div>
          <router-link to="/" class="footer-link">Início</router-link>
          <router-link to="/como-funciona" class="footer-link">Como funciona</router-link>
          <router-link to="/parceiro" class="footer-link">Seja fornecedor</router-link>
          <router-link to="/solicitar" class="footer-link">Solicitar orçamento</router-link>
        </div>

        <div class="footer-col">
          <div class="footer-col-title">Legal</div>
          <router-link to="/termos" class="footer-link">Termos de Uso</router-link>
          <router-link to="/privacidade" class="footer-link">Privacidade</router-link>
          <router-link to="/politica-repasse" class="footer-link">Política de Repasse</router-link>
        </div>

        <div class="footer-col">
          <div class="footer-col-title">Empresa</div>
          <span class="footer-info">TOP QUALITY BRASIL LTDA - ME</span>
          <span class="footer-info">Fundada em 29/06/2011</span>
          <span class="footer-info">Situação: Ativa</span>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© {{ new Date().getFullYear() }} Top Quality Brasil Ltda. Todos os direitos reservados.</span>
      </div>

    </v-container>
  </footer>
</template>

<style scoped>
.footer-wrap { background: #060F18; padding: 40px 16px 32px; }

.footer-top {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 48px;
  margin-bottom: 28px;
}

.footer-brand-desc {
  font-size: 14px; color: rgba(255,255,255,0.45); line-height: 1.7; max-width: 280px;
}

.footer-col { display: flex; flex-direction: column; gap: 12px; }
.footer-col-title {
  font-size: 11px; font-weight: 700; letter-spacing: 0.1em;
  text-transform: uppercase; color: rgba(255,255,255,0.3); margin-bottom: 4px;
}
.footer-link {
  font-size: 14px; color: rgba(255,255,255,0.6); text-decoration: none;
  transition: color 0.2s;
}
.footer-link:hover { color: #FF5500; }

.footer-info { font-size: 13px; color: rgba(255,255,255,0.4); }

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.08);
  padding-top: 28px;
  font-size: 13px;
  color: rgba(255,255,255,0.25);
}

@media (max-width: 960px) {
  .footer-top { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .footer-top { grid-template-columns: 1fr; }
}
</style>
