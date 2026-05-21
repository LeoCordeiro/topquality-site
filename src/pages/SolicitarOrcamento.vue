<template>
  <div>
    <div class="page-header">
      <v-container style="max-width:1200px">
        <div class="page-label">Contato</div>
        <h1 class="page-title">Solicitar orçamento</h1>
        <p class="page-sub">Conte sobre seu evento e montamos o kit de fornecedores ideal</p>
      </v-container>
    </div>

    <section style="padding:40px 16px; background:#fff">
      <v-container style="max-width:800px">

        <!-- FORMULÁRIO -->
        <div class="form-card" v-if="!enviado">
          <div class="form-intro">
            <h2 class="form-title">Dados do seu evento</h2>
            <p class="form-sub">Intermediamos fornecimento completo para eventos corporativos</p>
          </div>

          <div class="form-grid">
            <v-text-field v-model="nome" label="Seu nome ou empresa" variant="outlined" density="comfortable" color="#FF5500" />
            <v-text-field v-model="whatsapp" label="WhatsApp para retorno" variant="outlined" density="comfortable" color="#FF5500" prepend-inner-icon="mdi-whatsapp" placeholder="(00) 00000-0000" @input="mascaraTelefone" maxlength="15" />
          </div>

          <div class="form-grid">
            <v-select v-model="tipoEvento" :items="tiposEvento" label="Tipo de evento" variant="outlined" density="comfortable" color="#FF5500" />

            <!-- CAMPO DE DATA COM CALENDÁRIO -->
            <v-menu v-model="menuData" :close-on-content-click="false">
              <template #activator="{ props }">
                <v-text-field
                  v-bind="props"
                  :model-value="dataFormatada"
                  label="Data prevista do evento"
                  variant="outlined"
                  density="comfortable"
                  color="#FF5500"
                  prepend-inner-icon="mdi-calendar"
                  readonly
                />
              </template>
              <v-date-picker
                v-model="dataEvento"
                color="#FF5500"
                :min="hoje"
                @update:model-value="menuData = false"
              />
            </v-menu>
          </div>

          <v-select v-model="segmento" :items="segmentos" label="O que você precisa fornecer" variant="outlined" density="comfortable" color="#FF5500" multiple chips class="mb-1" />
          <v-textarea v-model="descricao" label="Descreva seu evento e necessidades" variant="outlined" rows="4" color="#FF5500" />

          <a :href="whatsappFinal" target="_blank" class="btn-submit" @click="confirmarEnvio">
            <v-icon size="18">mdi-whatsapp</v-icon>
            Enviar solicitação
          </a>
          <p class="form-note">Resposta rápida • Sem compromisso • Atendimento especializado</p>
        </div>

        <!-- CONFIRMAÇÃO DE ENVIO -->
        <div class="success-card" v-else>
          <div class="success-icon">
            <v-icon size="48" color="#FF5500">mdi-check-circle</v-icon>
          </div>
          <h2 class="success-title">Solicitação enviada!</h2>
          <p class="success-text">
            Seu contato foi enviado com sucesso. Em breve nossa equipe entrará em contato
            pelo WhatsApp informado para dar sequência ao seu orçamento.
          </p>
          <div class="success-info">
            <v-icon size="16" color="#FF5500" class="mr-2">mdi-clock-outline</v-icon>
            Tempo médio de retorno: <strong>até 24 horas</strong>
          </div>
          <button class="btn-novo" @click="novoOrcamento">
            Fazer nova solicitação
          </button>
        </div>

      </v-container>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const nome = ref('')
const whatsapp = ref('')
const tipoEvento = ref('')
const segmento = ref([])
const dataEvento = ref(null)
const descricao = ref('')
const menuData = ref(false)
const enviado = ref(false)

const hoje = new Date().toISOString().substr(0, 10)

const dataFormatada = computed(() => {
  if (!dataEvento.value) return ''
  const d = new Date(dataEvento.value)
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
})

function mascaraTelefone() {
  let v = whatsapp.value.replace(/\D/g, '').slice(0, 11)
  if (v.length <= 10) {
    v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
  } else {
    v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
  }
  whatsapp.value = v
}

function confirmarEnvio() {
  setTimeout(() => { enviado.value = true }, 500)
}

function novoOrcamento() {
  nome.value = ''; whatsapp.value = ''; tipoEvento.value = ''
  segmento.value = []; dataEvento.value = null; descricao.value = ''
  enviado.value = false
}

const tiposEvento = [
  { title: 'Feira corporativa', value: 'Feira corporativa' },
  { title: 'Congresso ou conferência', value: 'Congresso ou conferência' },
  { title: 'Exposição', value: 'Exposição' },
  { title: 'Festa corporativa', value: 'Festa corporativa' },
  { title: 'Jantar ou almoço de negócios', value: 'Jantar ou almoço de negócios' },
  { title: 'Workshop ou treinamento', value: 'Workshop ou treinamento' },
  { title: 'Premiação ou gala', value: 'Premiação ou gala' },
  { title: 'Outro tipo de evento', value: 'Outro' },
]

const segmentos = [
  { title: 'Bebidas', value: 'Bebidas' },
  { title: 'Alimentos', value: 'Alimentos' },
  { title: 'Hortifrutigranjeiros', value: 'Hortifrutigranjeiros' },
  { title: 'Higiene pessoal', value: 'Higiene pessoal' },
  { title: 'Produtos de limpeza', value: 'Produtos de limpeza' },
  { title: 'Embalagens', value: 'Embalagens' },
  { title: 'Estrutura e infraestrutura', value: 'Estrutura' },
  { title: 'Decoração', value: 'Decoração' },
  { title: 'Audiovisual', value: 'Audiovisual' },
  { title: 'Uniformes e brindes', value: 'Uniformes e brindes' },
  { title: 'Outros', value: 'Outros' },
]

const numero = '5511960663525'
const whatsappFinal = computed(() => {
  const texto = `Olá, sou ${nome.value} e gostaria de solicitar um orçamento.\n\nEvento: ${tipoEvento.value}\nData: ${dataFormatada.value}\nNecessidades: ${Array.isArray(segmento.value) ? segmento.value.join(', ') : segmento.value}\nDescrição: ${descricao.value}\nContato: ${whatsapp.value}`
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`
})
</script>

<style scoped>
.page-header { background: #0D2B45; padding: 36px 16px 28px; }
.page-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #FF5500; margin-bottom: 8px; }
.page-title { font-size: clamp(24px,3.5vw,38px); font-weight: 800; color: #fff; letter-spacing: -0.03em; margin-bottom: 6px; }
.page-sub { font-size: 14px; color: rgba(255,255,255,0.55); line-height: 1.5; }

.form-card { background: #F8F8F8; border-radius: 24px; padding: 40px; }
.form-intro { margin-bottom: 28px; }
.form-title { font-size: 22px; font-weight: 700; color: #0D2B45; margin-bottom: 6px; }
.form-sub { font-size: 14px; color: #999; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 4px; }

.btn-submit { display: flex; align-items: center; justify-content: center; gap: 10px; background: #FF5500; color: #fff; font-size: 15px; font-weight: 600; padding: 16px; border-radius: 12px; text-decoration: none; transition: all 0.2s; margin-top: 16px; }
.btn-submit:hover { background: #E04D00; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(255,85,0,0.3); }
.form-note { text-align: center; font-size: 12px; color: #AAA; margin-top: 16px; }

/* Sucesso */
.success-card {
  background: #F8F8F8; border-radius: 24px; padding: 64px 40px;
  text-align: center;
}
.success-icon { margin-bottom: 24px; }
.success-title { font-size: 28px; font-weight: 800; color: #0D2B45; margin-bottom: 16px; letter-spacing: -0.02em; }
.success-text { font-size: 16px; color: #666; line-height: 1.7; max-width: 480px; margin: 0 auto 24px; }
.success-info {
  display: inline-flex; align-items: center;
  background: #FFF0EB; border-radius: 100px;
  padding: 10px 20px; font-size: 13px; color: #555;
  margin-bottom: 32px;
}
.success-info strong { color: #FF5500; margin-left: 4px; }
.btn-novo {
  background: transparent; border: 2px solid #0D2B45;
  color: #0D2B45; font-size: 14px; font-weight: 600;
  padding: 12px 28px; border-radius: 10px; cursor: pointer;
  transition: all 0.2s;
}
.btn-novo:hover { background: #0D2B45; color: #fff; }

@media (max-width: 600px) { .form-card { padding: 24px 16px; } .form-grid { grid-template-columns: 1fr; } }
</style>