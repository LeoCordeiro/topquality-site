<template>
  <div>
    <HeroSection />

    <!-- O QUE FAZEMOS -->
    <section class="section-light">
      <v-container style="max-width:1200px">
        <div class="section-label">O que intermediamos</div>
        <div class="section-grid-header">
          <h2 class="section-title">Fornecimento completo<br>para o seu evento</h2>
          <p class="section-sub">Atuamos como elo entre organizadores de eventos corporativos e os melhores atacadistas do Brasil.</p>
        </div>

        <div class="cards-grid">
          <div class="feat-card" v-for="item in servicos" :key="item.title">
            <div class="feat-icon">
              <v-icon size="22" color="#FF5500">{{ item.icon }}</v-icon>
            </div>
            <div class="feat-title">{{ item.title }}</div>
            <div class="feat-desc">{{ item.desc }}</div>
          </div>
        </div>
      </v-container>
    </section>

    <!-- COMO FUNCIONA -->
    <section class="section-dark">
      <v-container style="max-width:1200px">
        <div class="section-label" style="color:rgba(255,255,255,0.5)">Processo</div>
        <h2 class="section-title" style="color:#fff">Do briefing ao<br>kit pronto em 4 etapas</h2>

        <div class="steps-grid">
          <div class="step" v-for="(step, i) in steps" :key="i">
            <div class="step-num">{{ String(i+1).padStart(2,'0') }}</div>
            <div class="step-title">{{ step.title }}</div>
            <div class="step-desc">{{ step.desc }}</div>
          </div>
        </div>
      </v-container>
    </section>

    <!-- SOBRE NÓS -->
    <section class="section-about">
      <v-container style="max-width:1200px">

        <div class="about-grid">

          <!-- LADO ESQUERDO: números -->
          <div class="about-left">
            <div class="section-label">Sobre nós</div>
            <h2 class="about-title">Mais de uma década<br>conectando negócios</h2>

            <div class="about-stats">
              <div class="about-stat" v-for="n in numeros" :key="n.value">
                <div class="about-stat-value">{{ n.value }}</div>
                <div class="about-stat-label">{{ n.label }}</div>
              </div>
            </div>
          </div>

          <!-- LADO DIREITO: história -->
          <div class="about-right">
            <p class="about-text">
              Fundada em <strong>29 de junho de 2011</strong>, a Top Quality Brasil nasceu com um propósito claro:
              simplificar e profissionalizar o fornecimento para eventos corporativos no Brasil.
            </p>
            <p class="about-text">
              Ao longo de mais de 12 anos de trajetória, construímos uma rede sólida de fornecedores
              atacadistas em diversas categorias — bebidas, alimentos, higiene, embalagens e muito mais —
              e desenvolvemos a expertise para intermediar negócios com agilidade e confiança.
            </p>
            <p class="about-text">
              Hoje atuamos como plataforma B2B de conexão entre organizadores de feiras, congressos,
              exposições e festas corporativas e os melhores fornecedores do mercado. Somos o elo
              que faltava entre quem organiza e quem fornece — com transparência, qualidade e resultado.
            </p>

            <div class="about-values">
              <div class="about-value" v-for="v in valores" :key="v.title">
                <div class="about-value-icon">
                  <v-icon size="16" color="#FF5500">{{ v.icon }}</v-icon>
                </div>
                <div>
                  <div class="about-value-title">{{ v.title }}</div>
                  <div class="about-value-desc">{{ v.desc }}</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </v-container>
    </section>

    <!-- SEJA FORNECEDOR -->
    <section class="section-light section-cta-banner">
      <v-container style="max-width:1200px">
        <div class="cta-banner">
          <div class="cta-banner-text">
            <div class="section-label">Para fornecedores</div>
            <h2 class="section-title" style="margin-bottom:12px">Receba demandas de eventos<br>corporativos reais</h2>
            <p style="color:#666; font-size:15px; line-height:1.7">
              Se você é atacadista de bebidas, alimentos, higiene ou embalagens,
              cadastre-se e conecte-se a organizadores de eventos em todo o Brasil.
            </p>
          </div>
          <div class="cta-banner-actions">
            <router-link to="/parceiro" class="btn-dark">
              Quero ser fornecedor
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </router-link>
            <router-link to="/solicitar" class="btn-outline-dark">Solicitar orçamento</router-link>
          </div>
        </div>
      </v-container>
    </section>

  </div>
</template>

<script setup>
import HeroSection from '@/components/HeroSection.vue'

const servicos = [
  { icon: 'mdi-bottle-wine', title: 'Bebidas', desc: 'Atacadistas de bebidas alcoólicas e não alcoólicas para eventos de todos os portes.' },
  { icon: 'mdi-food-apple', title: 'Alimentos', desc: 'Fornecedores de alimentos, produtos alimentícios e hortifrutigranjeiros.' },
  { icon: 'mdi-spray-bottle', title: 'Higiene e Limpeza', desc: 'Produtos de higiene pessoal e conservação para estruturar seu evento.' },
  { icon: 'mdi-package-variant', title: 'Embalagens', desc: 'Atacadistas de embalagens para buffet, distribuição e branding.' },
  { icon: 'mdi-silverware-fork-knife', title: 'Buffet e Catering', desc: 'Conexão com fornecedores de alimentação coletiva para eventos corporativos.' },
  { icon: 'mdi-tag-multiple', title: 'Brindes e Uniformes', desc: 'Fornecedores de brindes corporativos, uniformes e materiais de evento.' },
]

const steps = [
  { title: 'Briefing', desc: 'Você descreve seu evento: tipo, porte, data e o que precisa fornecer.' },
  { title: 'Mapeamento', desc: 'Identificamos os melhores fornecedores atacadistas para cada categoria.' },
  { title: 'Negociação', desc: 'Negociamos condições, prazos e valores com cada fornecedor em seu nome.' },
  { title: 'Kit pronto', desc: 'Você recebe o kit completo de fornecedores organizado e pronto.' },
]

const valores = [
  { icon: 'mdi-shield-check', title: 'Transparência', desc: 'Negociações claras e honestas em todas as etapas.' },
  { icon: 'mdi-lightning-bolt', title: 'Agilidade', desc: 'Retorno em até 24h e execução eficiente.' },
  { icon: 'mdi-star-circle', title: 'Qualidade', desc: 'Fornecedores rigorosamente selecionados.' },
]

const numeros = [
  { value: '+12', label: 'Anos de mercado' },
  { value: '100%', label: 'Foco em B2B' },
  { value: '24h', label: 'Retorno garantido' },
  { value: '+6', label: 'Categorias de fornecimento' },
]
</script>

<style scoped>
.section-light { padding: 48px 16px; background: #fff; }
.section-cta-banner { padding: 40px 16px !important; }
.section-dark { padding: 48px 16px; background: #0D2B45; }
.section-accent { padding: 40px 16px; background: #FF5500; }

.section-label {
  font-size: 11px; font-weight: 700; letter-spacing: 0.12em;
  text-transform: uppercase; color: #FF5500; margin-bottom: 16px;
}
.section-grid-header {
  display: grid; grid-template-columns: 1fr 1fr; gap: 40px;
  align-items: end; margin-bottom: 32px;
}
.section-title {
  font-size: clamp(28px, 3.5vw, 44px); font-weight: 800;
  color: #0D2B45; line-height: 1.1; letter-spacing: -0.02em; margin-bottom: 0;
}
.section-sub { font-size: 16px; color: #666; line-height: 1.7; }

/* Cards grid */
.cards-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;
}
.feat-card {
  border: 1px solid #EBEBEB; border-radius: 16px; padding: 32px;
  transition: all 0.25s;
}
.feat-card:hover { border-color: #FF5500; transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.08); }
.feat-icon {
  width: 44px; height: 44px; background: #FFF0EB; border-radius: 12px;
  display: flex; align-items: center; justify-content: center; margin-bottom: 20px;
}
.feat-title { font-size: 17px; font-weight: 700; color: #0D2B45; margin-bottom: 8px; }
.feat-desc { font-size: 14px; color: #888; line-height: 1.6; }

/* Steps */
.steps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(255,255,255,0.1); margin-top: 56px; border-radius: 16px; overflow: hidden; }
.step { padding: 40px 32px; background: #0D2B45; }
.step-num { font-size: 48px; font-weight: 900; color: rgba(255,85,0,0.3); letter-spacing: -0.04em; line-height: 1; margin-bottom: 20px; }
.step-title { font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 12px; }
.step-desc { font-size: 14px; color: rgba(255,255,255,0.5); line-height: 1.7; }

/* Sobre nós */
.section-about { padding: 48px 16px; background: #F8F8F8; }

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 80px;
  align-items: start;
}

.about-title {
  font-size: clamp(28px, 3vw, 42px);
  font-weight: 800;
  color: #0D2B45;
  letter-spacing: -0.02em;
  line-height: 1.1;
  margin-bottom: 24px;
}

.about-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.about-stat {
  background: #fff;
  border: 1px solid #EBEBEB;
  border-radius: 16px;
  padding: 28px 24px;
}
.about-stat-value {
  font-size: 38px;
  font-weight: 900;
  color: #0D2B45;
  letter-spacing: -0.04em;
  line-height: 1;
  margin-bottom: 6px;
}
.about-stat:first-child .about-stat-value { color: #FF5500; }
.about-stat-label {
  font-size: 11px;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.about-text {
  font-size: 15px;
  color: #555;
  line-height: 1.8;
  margin-bottom: 20px;
}
.about-text strong { color: #0D2B45; }

.about-values {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 36px;
  padding-top: 36px;
  border-top: 1px solid #EBEBEB;
}
.about-value {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.about-value-icon {
  width: 32px; height: 32px;
  background: #FFF0EB;
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}
.about-value-title {
  font-size: 14px;
  font-weight: 700;
  color: #0D2B45;
  margin-bottom: 2px;
}
.about-value-desc { font-size: 13px; color: #888; line-height: 1.5; }

@media (max-width: 900px) {
  .about-grid { grid-template-columns: 1fr; gap: 48px; }
  .about-stats { grid-template-columns: repeat(2, 1fr); }
}

/* CTA Banner */
.cta-banner {
  background: #F8F8F8; border-radius: 24px; padding: 64px;
  display: grid; grid-template-columns: 1fr auto; gap: 48px; align-items: center;
}
.cta-banner-actions { display: flex; flex-direction: column; gap: 12px; align-items: center; }

.btn-dark {
  display: inline-flex; align-items: center; gap: 8px;
  background: #0D2B45; color: #fff; font-size: 15px; font-weight: 600;
  padding: 14px 28px; border-radius: 10px; text-decoration: none;
  transition: all 0.2s; white-space: nowrap;
}
.btn-dark:hover { background: #0A2236; transform: translateY(-1px); }

.btn-outline-dark {
  display: inline-flex; align-items: center;
  color: #0D2B45; font-size: 14px; font-weight: 600;
  text-decoration: none; border-bottom: 1px solid #0D2B45;
  padding-bottom: 2px; transition: all 0.2s;
}
.btn-outline-dark:hover { color: #FF5500; border-color: #FF5500; }

@media (max-width: 960px) {
  .section-grid-header { grid-template-columns: 1fr; }
  .cards-grid { grid-template-columns: 1fr 1fr; }
  .steps-grid { grid-template-columns: 1fr 1fr; }
  .numbers-grid { grid-template-columns: 1fr 1fr; }
  .cta-banner { grid-template-columns: 1fr; padding: 40px; }
}
@media (max-width: 600px) {
  .cards-grid { grid-template-columns: 1fr; }
  .steps-grid { grid-template-columns: 1fr; }
  .numbers-grid { grid-template-columns: 1fr 1fr; }
}
</style>