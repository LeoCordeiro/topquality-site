<template>
  <div>
    <div class="page-header">
      <v-container style="max-width:1200px">
        <div class="page-label">Quem somos</div>
        <h1 class="page-title">Sobre a<br>Top Quality Brasil</h1>
        <p class="page-sub">Mais de 12 anos conectando eventos corporativos aos melhores fornecedores do Brasil</p>
      </v-container>
    </div>

    <!-- HISTÓRIA -->
    <section class="section-white">
      <v-container style="max-width:1200px">
        <div class="historia-grid">

          <div class="historia-left">
            <div class="page-label" style="color:#FF5500">Nossa história</div>
            <h2 class="block-title">Uma trajetória construída<br>sobre confiança</h2>

            <div class="timeline">
              <div class="timeline-item" v-for="item in timeline" :key="item.ano">
                <div class="timeline-ano">{{ item.ano }}</div>
                <div class="timeline-content">
                  <div class="timeline-title">{{ item.title }}</div>
                  <div class="timeline-desc">{{ item.desc }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="historia-right">
            <p class="about-text">
              Fundada em <strong>29 de junho de 2011</strong>, a Top Quality Brasil nasceu com um propósito claro:
              simplificar e profissionalizar o fornecimento para eventos corporativos no Brasil.
            </p>
            <p class="about-text">
              Ao longo de mais de 12 anos de trajetória, construímos uma rede sólida de fornecedores
              atacadistas em diversas categorias — bebidas, alimentos, higiene, embalagens e muito mais.
            </p>
            <p class="about-text">
              Hoje atuamos como plataforma B2B de conexão entre organizadores de feiras, congressos,
              exposições e festas corporativas e os melhores fornecedores do mercado. Somos o elo
              que faltava entre quem organiza e quem fornece — com transparência, qualidade e resultado.
            </p>

            <!-- STATS -->
            <div class="stats-grid">
              <div class="stat-box" v-for="n in numeros" :key="n.value">
                <div class="stat-value">{{ n.value }}</div>
                <div class="stat-label">{{ n.label }}</div>
              </div>
            </div>
          </div>

        </div>
      </v-container>
    </section>

    <!-- VALORES -->
    <section class="section-gray">
      <v-container style="max-width:1200px">
        <div class="text-center mb-12">
          <div class="page-label" style="color:#FF5500; text-align:center">Nossa essência</div>
          <h2 class="block-title" style="text-align:center">O que nos guia</h2>
        </div>

        <div class="valores-grid">
          <div class="valor-card" v-for="v in valores" :key="v.title">
            <div class="valor-icon">
              <v-icon size="24" color="#FF5500">{{ v.icon }}</v-icon>
            </div>
            <h3 class="valor-title">{{ v.title }}</h3>
            <p class="valor-desc">{{ v.desc }}</p>
          </div>
        </div>
      </v-container>
    </section>

    <!-- CTA -->
    <section class="section-dark-cta">
      <v-container style="max-width:900px; text-align:center">
        <h2 class="cta-title">Pronto para conectar seu evento<br>aos melhores fornecedores?</h2>
        <div class="cta-actions">
          <router-link to="/solicitar" class="btn-orange">Solicitar orçamento</router-link>
          <router-link to="/parceiro" class="btn-outline-white">Quero ser fornecedor</router-link>
        </div>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const timeline = [
  { ano: '2011', title: 'Fundação', desc: 'A Top Quality Brasil é fundada em Junho de 2011, com foco em intermediação e agenciamento de serviços.' },
  { ano: '2014', title: 'Expansão de categorias', desc: 'Ampliamos nossa atuação para bebidas, alimentos, higiene e embalagens, consolidando o modelo B2B.' },
  { ano: '2018', title: 'Foco em eventos corporativos', desc: 'Especializamos em conectar organizadores de feiras, congressos e eventos com fornecedores atacadistas.' },
  { ano: '2024', title: 'Plataforma B2B', desc: 'Lançamos nossa plataforma digital para facilitar a intermediação entre eventos e fornecedores em todo o Brasil.' },
]

const numeros = [
  { value: '+12', label: 'Anos de mercado' },
  { value: 'B2B', label: 'Foco corporativo' },
  { value: '24h', label: 'Retorno garantido' },
  { value: '+6', label: 'Categorias' },
]

const valores = [
  { icon: 'mdi-shield-check-outline', title: 'Transparência', desc: 'Todas as negociações são conduzidas com clareza e honestidade, sem letras miúdas ou surpresas.' },
  { icon: 'mdi-lightning-bolt-outline', title: 'Agilidade', desc: 'Retorno em até 24 horas e execução eficiente para que seu evento aconteça sem atrasos.' },
  { icon: 'mdi-star-outline', title: 'Qualidade', desc: 'Fornecedores rigorosamente selecionados para garantir o melhor padrão para cada evento.' },
  { icon: 'mdi-handshake-outline', title: 'Comprometimento', desc: 'Tratamos cada evento como único e nos dedicamos a encontrar a solução ideal para cada cliente.' },
  { icon: 'mdi-account-group-outline', title: 'Parceria', desc: 'Construímos relações de longo prazo com fornecedores e clientes, baseadas em confiança mútua.' },
  { icon: 'mdi-chart-line', title: 'Resultado', desc: 'Nosso sucesso é medido pelo sucesso dos eventos que intermediamos. Simples assim.' },
]
</script>

<style scoped>
.page-header { background: #0D2B45; padding: 48px 16px; }
.page-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #FF5500; margin-bottom: 16px; }
.page-title { font-size: clamp(36px,5vw,64px); font-weight: 800; color: #fff; letter-spacing: -0.03em; margin-bottom: 20px; line-height: 1.05; }
.page-sub { font-size: 18px; color: rgba(255,255,255,0.55); max-width: 520px; line-height: 1.6; }

.section-white { padding: 48px 16px; background: #fff; }
.section-gray { padding: 48px 16px; background: #F8F8F8; }
.section-dark-cta { padding: 48px 16px; background: #0D2B45; }

.block-title { font-size: clamp(26px,3vw,40px); font-weight: 800; color: #0D2B45; letter-spacing: -0.02em; line-height: 1.1; margin-bottom: 24px; }

.historia-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 48px; align-items: start; }

/* Timeline */
.timeline { display: flex; flex-direction: column; gap: 0; }
.timeline-item { display: grid; grid-template-columns: 56px 1fr; gap: 20px; padding-bottom: 32px; position: relative; }
.timeline-item:not(:last-child)::before { content: ''; position: absolute; left: 24px; top: 28px; bottom: 0; width: 1px; background: #EBEBEB; }
.timeline-ano { font-size: 13px; font-weight: 800; color: #FF5500; padding-top: 2px; }
.timeline-title { font-size: 15px; font-weight: 700; color: #0D2B45; margin-bottom: 6px; }
.timeline-desc { font-size: 13px; color: #888; line-height: 1.6; }

.about-text { font-size: 15px; color: #555; line-height: 1.8; margin-bottom: 20px; }
.about-text strong { color: #0D2B45; }

.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 24px; padding-top: 24px; border-top: 1px solid #EBEBEB; }
.stat-box { text-align: center; padding: 20px 12px; background: #F8F8F8; border-radius: 12px; }
.stat-value { font-size: 28px; font-weight: 900; color: #0D2B45; letter-spacing: -0.03em; }
.stat-box:first-child .stat-value { color: #FF5500; }
.stat-label { font-size: 10px; color: #999; text-transform: uppercase; letter-spacing: 0.07em; margin-top: 4px; }

/* Valores */
.valores-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.valor-card { background: #fff; border: 1px solid #EBEBEB; border-radius: 16px; padding: 32px; transition: all 0.25s; }
.valor-card:hover { border-color: #FF5500; transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.07); }
.valor-icon { width: 48px; height: 48px; background: #FFF0EB; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }
.valor-title { font-size: 17px; font-weight: 700; color: #0D2B45; margin-bottom: 10px; }
.valor-desc { font-size: 14px; color: #888; line-height: 1.7; }

/* CTA */
.cta-title { font-size: clamp(26px,3.5vw,42px); font-weight: 800; color: #fff; letter-spacing: -0.02em; line-height: 1.15; margin-bottom: 20px; }
.cta-actions { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.btn-orange { display: inline-flex; align-items: center; background: #FF5500; color: #fff; font-size: 15px; font-weight: 600; padding: 14px 28px; border-radius: 10px; text-decoration: none; transition: all 0.2s; }
.btn-orange:hover { background: #E04D00; transform: translateY(-2px); }
.btn-outline-white { display: inline-flex; align-items: center; border: 1px solid rgba(255,255,255,0.3); color: rgba(255,255,255,0.8); font-size: 15px; font-weight: 500; padding: 14px 28px; border-radius: 10px; text-decoration: none; transition: all 0.2s; }
.btn-outline-white:hover { border-color: #fff; color: #fff; }

@media (max-width: 960px) {
  .historia-grid { grid-template-columns: 1fr; gap: 48px; }
  .valores-grid { grid-template-columns: 1fr 1fr; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .valores-grid { grid-template-columns: 1fr; }
}
</style>
