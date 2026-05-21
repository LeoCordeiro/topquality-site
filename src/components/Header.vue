<template>
  <v-app-bar height="72" flat color="surface" elevation="0" class="border-bottom">
    <v-container class="d-flex align-center" style="max-width:1200px">

      <v-btn icon class="mr-2 d-md-none" @click="drawer = !drawer" variant="text">
        <v-icon>mdi-menu</v-icon>
      </v-btn>

      <router-link to="/" style="text-decoration:none">
        <img :src="require('@/assets/logoheader.png')" style="height:48px; width:auto; border-radius:6px" />
      </router-link>

      <v-spacer />

      <nav class="d-none d-md-flex align-center" style="gap:8px">
        <router-link to="/sobre" class="nav-link">Sobre nós</router-link>
        <router-link to="/como-funciona" class="nav-link">Como funciona</router-link>
        <router-link to="/parceiro" class="nav-link">Fornecedores</router-link>
        <router-link to="/solicitar" class="cta-link">
          Solicitar orçamento
          <v-icon size="16" class="ml-1">mdi-arrow-right</v-icon>
        </router-link>
      </nav>

    </v-container>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary location="left">
    <div class="pa-5" style="background:#0D2B45">
      <img :src="require('@/assets/logohero.png')" style="height:48px; border-radius:6px" />
    </div>
    <v-list class="mt-2">
      <v-list-item to="/" title="Início" prepend-icon="mdi-home-outline" />
      <v-list-item to="/sobre" title="Sobre nós" prepend-icon="mdi-information-outline" />
      <v-list-item to="/como-funciona" title="Como funciona" prepend-icon="mdi-help-circle-outline" />
      <v-list-item to="/parceiro" title="Fornecedores" prepend-icon="mdi-handshake-outline" />
      <v-divider class="my-2" />
      <v-list-item to="/solicitar" title="Solicitar orçamento" prepend-icon="mdi-arrow-right" />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'
const drawer = ref(false)
</script>

<style scoped>
.border-bottom { border-bottom: 1px solid #EBEBEB !important; }

.nav-link {
  text-decoration: none;
  color: #0D2B45;
  font-size: 14px;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 8px;
  transition: background 0.2s;
  letter-spacing: 0.01em;
}
.nav-link:hover { background: #F5F5F5; }

.cta-link {
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  background: #FF5500;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: 8px;
  margin-left: 8px;
  transition: all 0.2s;
  letter-spacing: 0.01em;
}
.cta-link:hover { background: #E04D00; transform: translateY(-1px); }
</style>
