<template>
  <div>
    <div class="page-header">
      <v-container style="max-width:1200px">
        <div class="page-label">Transparência</div>
        <h1 class="page-title">Como funciona</h1>
        <p class="page-sub">Do primeiro contato ao kit de fornecedores pronto para o seu evento</p>
      </v-container>
    </div>

    <!-- STEPS -->
    <section style="padding:48px 16px; background:#fff">
      <v-container style="max-width:1200px">
        <div class="steps-grid">
          <div class="step-card" v-for="(step, i) in steps" :key="i">
            <div class="step-connector" v-if="i < steps.length - 1"></div>
            <div class="step-num">{{ String(i+1).padStart(2,'0') }}</div>
            <div class="step-icon-wrap">
              <v-icon size="22" color="#FF5500">{{ step.icon }}</v-icon>
            </div>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-desc">{{ step.desc }}</p>
          </div>
        </div>
      </v-container>
    </section>

    <!-- SOBRE -->
    <section style="padding:40px 16px 56px; background:#F8F8F8">
      <v-container style="max-width:900px">
        <div class="about-card">
          <div class="section-label">Sobre a Top Quality Brasil</div>
          <h2 class="about-title">+12 anos conectando<br>eventos e fornecedores</h2>
          <p class="about-text">
            A <strong>Top Quality Brasil</strong> atua como plataforma B2B de intermediação entre organizadores
            de eventos corporativos e fornecedores atacadistas de insumos.
          </p>
          <p class="about-text" style="color:#888">
            Com mais de 12 anos de mercado, especializamos em intermediar o fornecimento para feiras,
            congressos, exposições e festas corporativas — conectando demanda e oferta com agilidade,
            qualidade e as melhores condições comerciais.
          </p>
          <router-link to="/solicitar" class="btn-cta">
            Solicitar orçamento
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </router-link>
        </div>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const steps = [
  { icon: 'mdi-clipboard-text-outline', title: 'Briefing do evento', desc: 'Você nos conta tudo sobre seu evento: tipo (feira, congresso, festa), data, porte, número de pessoas e quais categorias de insumos você precisa. Quanto mais detalhes, melhor conseguimos servir você.' },
  { icon: 'mdi-magnify', title: 'Mapeamento de fornecedores', desc: 'Com base no briefing, nossa equipe mapeia os melhores fornecedores atacadistas disponíveis para cada categoria: bebidas, alimentos, higiene, embalagens e mais.' },
  { icon: 'mdi-handshake', title: 'Negociação em seu nome', desc: 'Negociamos condições, prazos de entrega e valores com cada fornecedor, buscando as melhores condições para o seu evento. Você não precisa se preocupar com nada.' },
  { icon: 'mdi-package-variant-closed-check', title: 'Kit de fornecedores pronto', desc: 'Você recebe um kit completo e organizado com todos os fornecedores selecionados, condições negociadas e informações de contato — pronto para o seu evento acontecer.' },
]
</script>

<style scoped>
.page-header { background: #0D2B45; padding: 36px 16px 28px; }
.page-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #FF5500; margin-bottom: 8px; }
.page-title { font-size: clamp(24px,3.5vw,38px); font-weight: 800; color: #fff; letter-spacing: -0.03em; margin-bottom: 6px; }
.page-sub { font-size: 14px; color: rgba(255,255,255,0.55); max-width: 500px; line-height: 1.5; }

.steps-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  position: relative;
  margin-bottom: 8px;
}

.step-card {
  position: relative;
  padding: 32px 24px;
  border: 1px solid #EBEBEB;
  border-right: none;
  background: #fff;
  transition: all 0.25s;
}
.step-card:first-child { border-radius: 16px 0 0 16px; }
.step-card:last-child { border-radius: 0 16px 16px 0; border-right: 1px solid #EBEBEB; }
.step-card:hover { background: #FAFAFA; }
.step-card:hover .step-num { color: rgba(255,85,0,0.2); }

.step-connector {
  position: absolute;
  top: 52px;
  right: -12px;
  width: 24px;
  height: 24px;
  background: #FF5500;
  border-radius: 50%;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
}
.step-connector::after {
  content: '→';
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.step-num { font-size: 40px; font-weight: 900; color: #EBEBEB; letter-spacing: -0.04em; line-height: 1; margin-bottom: 16px; }
.step-icon-wrap { width: 44px; height: 44px; background: #FFF0EB; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
.step-title { font-size: 15px; font-weight: 700; color: #0D2B45; margin-bottom: 10px; }
.step-desc { font-size: 13px; color: #888; line-height: 1.65; }

@media (max-width: 768px) {
  .steps-grid { grid-template-columns: 1fr 1fr; }
  .step-card { border-right: none; border-bottom: none; }
  .step-card:nth-child(2) { border-radius: 0 16px 0 0; border-right: 1px solid #EBEBEB; }
  .step-card:nth-child(3) { border-radius: 0 0 0 16px; border-bottom: 1px solid #EBEBEB; }
  .step-card:last-child { border-radius: 0 0 16px 0; border-right: 1px solid #EBEBEB; border-bottom: 1px solid #EBEBEB; }
  .step-card:first-child { border-radius: 16px 0 0 0; }
  .step-connector { display: none; }
}
@media (max-width: 480px) {
  .steps-grid { grid-template-columns: 1fr; }
  .step-card { border-right: 1px solid #EBEBEB; border-bottom: none; border-radius: 0 !important; }
  .step-card:first-child { border-radius: 16px 16px 0 0 !important; }
  .step-card:last-child { border-radius: 0 0 16px 16px !important; border-bottom: 1px solid #EBEBEB; }
}

.about-card { background: #fff; border-radius: 20px; padding: 40px; border: 1px solid #EBEBEB; }
.section-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #FF5500; margin-bottom: 12px; }
.about-title { font-size: clamp(22px,2.5vw,32px); font-weight: 800; color: #0D2B45; letter-spacing: -0.02em; margin-bottom: 16px; line-height: 1.15; }
.about-text { font-size: 15px; color: #555; line-height: 1.7; margin-bottom: 12px; }
.about-text strong { color: #0D2B45; }

.btn-cta { display: inline-flex; align-items: center; gap: 8px; background: #FF5500; color: #fff; font-size: 14px; font-weight: 600; padding: 12px 24px; border-radius: 10px; text-decoration: none; margin-top: 24px; transition: all 0.2s; }
.btn-cta:hover { background: #E04D00; transform: translateY(-2px); }
</style>
