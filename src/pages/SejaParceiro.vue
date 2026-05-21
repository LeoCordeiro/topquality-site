<template>
  <div>
    <div class="page-header">
      <v-container style="max-width:1200px">
        <div class="page-label">Para fornecedores</div>
        <h1 class="page-title">Seja um fornecedor<br>parceiro</h1>
        <p class="page-sub">Receba demandas reais de eventos corporativos em todo o Brasil</p>
      </v-container>
    </div>

    <section style="padding:40px 16px; background:#fff">
      <v-container style="max-width:1200px">
        <div class="partner-grid">

          <!-- BENEFÍCIOS -->
          <div>
            <div class="section-label">Vantagens</div>
            <h2 class="section-title">Por que ser parceiro<br>da Top Quality Brasil?</h2>
            <div class="benefits-list">
              <div class="benefit-item" v-for="item in beneficios" :key="item">
                <div class="benefit-check">
                  <v-icon size="14" color="#FF5500">mdi-check</v-icon>
                </div>
                <span>{{ item }}</span>
              </div>
            </div>
          </div>

          <!-- FORMULÁRIO -->
          <div class="form-card" v-if="!enviado">
            <div class="form-header">
              <h3 class="form-title">Cadastro de fornecedor</h3>
              <p class="form-sub">Preencha e entraremos em contato</p>
            </div>

            <div class="form-fields">
              <v-text-field v-model="nome" label="Nome ou razão social" variant="outlined" density="comfortable" color="#FF5500" />
              <v-text-field v-model="whatsapp" label="WhatsApp para contato" variant="outlined" density="comfortable" color="#FF5500" prepend-inner-icon="mdi-whatsapp" placeholder="(00) 00000-0000" @input="mascaraTelefone" maxlength="15" />
              <v-select v-model="segmento" :items="segmentos" label="O que você fornece" variant="outlined" density="comfortable" color="#FF5500" />
              <v-textarea v-model="descricao" label="Descreva brevemente seu negócio" variant="outlined" rows="3" color="#FF5500" />
            </div>

            <a :href="whatsappLink" target="_blank" class="btn-submit" @click="confirmarEnvio">
              <v-icon size="18">mdi-whatsapp</v-icon>
              Quero ser fornecedor
            </a>
            <p class="form-note">Cadastro rápido • Sem burocracia • Resposta ágil</p>
          </div>

          <!-- CONFIRMAÇÃO -->
          <div class="success-card" v-else>
            <div class="success-icon">
              <v-icon size="48" color="#FF5500">mdi-check-circle</v-icon>
            </div>
            <h3 class="success-title">Cadastro enviado!</h3>
            <p class="success-text">
              Seu cadastro como fornecedor foi enviado com sucesso. Em breve nossa equipe
              entrará em contato pelo WhatsApp informado para dar continuidade à parceria.
            </p>
            <div class="success-info">
              <v-icon size="16" color="#FF5500" class="mr-2">mdi-clock-outline</v-icon>
              Tempo médio de retorno: <strong>até 24 horas</strong>
            </div>
            <button class="btn-novo" @click="novoCadastro">
              Fazer novo cadastro
            </button>
          </div>

        </div>
      </v-container>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const nome = ref(''); const whatsapp = ref(''); const segmento = ref(''); const descricao = ref('')
const enviado = ref(false)

function confirmarEnvio() {
  setTimeout(() => { enviado.value = true }, 500)
}

function novoCadastro() {
  nome.value = ''; whatsapp.value = ''; segmento.value = ''; descricao.value = ''
  enviado.value = false
}

function mascaraTelefone(e) {
  let v = whatsapp.value.replace(/\D/g, '').slice(0, 11)
  if (v.length <= 10) {
    v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
  } else {
    v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
  }
  whatsapp.value = v
}

const beneficios = [
  'Acesso a demandas reais de eventos corporativos',
  'Feiras, congressos, exposições e festas B2B',
  'Conexão direta com organizadores de eventos',
  'Sem mensalidade — modelo por resultado',
  'Intermediação profissional e transparente',
  'Atuação em todo o território nacional',
]

const segmentos = [
  { title: 'Bebidas', value: 'Bebidas' },
  { title: 'Alimentos', value: 'Alimentos' },
  { title: 'Hortifrutigranjeiros', value: 'Hortifrutigranjeiros' },
  { title: 'Higiene pessoal', value: 'Higiene pessoal' },
  { title: 'Limpeza e conservação', value: 'Limpeza' },
  { title: 'Embalagens', value: 'Embalagens' },
  { title: 'Estrutura para eventos', value: 'Estrutura' },
  { title: 'Decoração', value: 'Decoração' },
  { title: 'Audiovisual', value: 'Audiovisual' },
  { title: 'Uniformes e brindes', value: 'Uniformes' },
  { title: 'Outros', value: 'Outros' },
]

const whatsappLink = 'https://wa.me/5511960663525?text=Olá%2C%20tenho%20interesse%20em%20ser%20fornecedor%20parceiro%20da%20Top%20Quality%20Brasil!'
</script>

<style scoped>
.page-header { background: #0D2B45; padding: 36px 16px 28px; }
.page-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #FF5500; margin-bottom: 8px; }
.page-title { font-size: clamp(24px,3.5vw,38px); font-weight: 800; color: #fff; letter-spacing: -0.03em; margin-bottom: 6px; }
.page-sub { font-size: 14px; color: rgba(255,255,255,0.55); max-width: 500px; line-height: 1.5; }

.section-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #FF5500; margin-bottom: 16px; }
.section-title { font-size: clamp(24px,3vw,38px); font-weight: 800; color: #0D2B45; letter-spacing: -0.02em; margin-bottom: 40px; line-height: 1.1; }

.partner-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }

.benefits-list { display: flex; flex-direction: column; gap: 16px; }
.benefit-item { display: flex; align-items: center; gap: 14px; font-size: 15px; color: #333; }
.benefit-check { width: 28px; height: 28px; background: #FFF0EB; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

.form-card { background: #F8F8F8; border-radius: 24px; padding: 40px; }
.form-header { margin-bottom: 28px; }
.form-title { font-size: 22px; font-weight: 700; color: #0D2B45; margin-bottom: 6px; }
.form-sub { font-size: 14px; color: #999; }
.form-fields { display: flex; flex-direction: column; gap: 4px; margin-bottom: 8px; }

.btn-submit { display: flex; align-items: center; justify-content: center; gap: 10px; background: #0D2B45; color: #fff; font-size: 15px; font-weight: 600; padding: 16px; border-radius: 12px; text-decoration: none; transition: all 0.2s; margin-top: 8px; }
.btn-submit:hover { background: #FF5500; }
.form-note { text-align: center; font-size: 12px; color: #AAA; margin-top: 16px; }

.success-card {
  background: #F8F8F8; border-radius: 24px; padding: 56px 40px;
  text-align: center;
}
.success-icon { margin-bottom: 20px; }
.success-title { font-size: 26px; font-weight: 800; color: #0D2B45; margin-bottom: 14px; letter-spacing: -0.02em; }
.success-text { font-size: 15px; color: #666; line-height: 1.7; max-width: 420px; margin: 0 auto 20px; }
.success-info {
  display: inline-flex; align-items: center;
  background: #FFF0EB; border-radius: 100px;
  padding: 10px 20px; font-size: 13px; color: #555;
  margin-bottom: 28px;
}
.success-info strong { color: #FF5500; margin-left: 4px; }
.btn-novo {
  background: transparent; border: 2px solid #0D2B45;
  color: #0D2B45; font-size: 14px; font-weight: 600;
  padding: 12px 28px; border-radius: 10px; cursor: pointer;
  transition: all 0.2s;
}
.btn-novo:hover { background: #0D2B45; color: #fff; }

@media (max-width: 900px) { .partner-grid { grid-template-columns: 1fr; gap: 48px; } }
</style>