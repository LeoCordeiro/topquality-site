<template>
  <div class="hero-wrap">
    <v-container style="max-width:1200px" class="py-0">
      <div class="hero-inner">

        <!-- LEFT: texto -->
        <div class="hero-text">

          <div class="hero-badge">
            <span class="badge-dot"></span>
            Plataforma B2B para eventos corporativos
          </div>

          <h1 class="hero-title">
            O elo entre<br>
            <span class="hero-highlight">eventos</span> e<br>
            fornecedores
          </h1>

          <p class="hero-desc">
            Conectamos organizadores de feiras, congressos e festas corporativas
            com atacadistas de bebidas, alimentos, higiene e embalagens —
            intermediação inteligente, rápida e confiável.
          </p>

          <div class="hero-stats">
            <div class="stat">
              <span class="stat-value">+12</span>
              <span class="stat-label">anos de mercado</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-value">B2B</span>
              <span class="stat-label">foco corporativo</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-value">24h</span>
              <span class="stat-label">retorno garantido</span>
            </div>
          </div>

          <div class="hero-actions">
            <router-link to="/solicitar" class="btn-primary">
              Solicitar orçamento
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </router-link>
            <router-link to="/sobre" class="btn-ghost">
              Sobre nós
            </router-link>
          </div>

        </div>

        <!-- RIGHT: logo card -->
        <div class="hero-visual">
          <div class="visual-card">
            <img :src="require('@/assets/logohero.png')" class="visual-logo" />
            <div class="visual-tag">
              <v-icon size="14" color="#FF5500">mdi-check-circle</v-icon>
              <span>Empresa ativa desde 2011</span>
            </div>
          </div>
          <!-- Decoração -->
          <div class="deco-circle deco-1"></div>
          <div class="deco-circle deco-2"></div>
        </div>

      </div>
    </v-container>
  </div>
</template>

<script setup>
</script>
<style scoped>
.hero-wrap {
  background: #0D2B45;
  min-height: 70vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}
.hero-wrap::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 70% 50%, rgba(255,85,0,0.12) 0%, transparent 60%);
}

.hero-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
  padding: 48px 0;
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  color: rgba(255,255,255,0.8);
  font-size: 12px;
  font-weight: 500;
  padding: 6px 14px;
  border-radius: 100px;
  margin-bottom: 28px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.badge-dot {
  width: 6px; height: 6px;
  background: #FF5500;
  border-radius: 50%;
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.hero-title {
  font-size: clamp(40px, 5vw, 68px);
  font-weight: 800;
  color: #fff;
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 24px;
}
.hero-highlight {
  color: #FF5500;
  position: relative;
}

.hero-desc {
  font-size: 16px;
  color: rgba(255,255,255,0.6);
  line-height: 1.7;
  max-width: 480px;
  margin-bottom: 40px;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 40px;
}
.stat { display: flex; flex-direction: column; }
.stat-value { font-size: 24px; font-weight: 800; color: #fff; letter-spacing: -0.02em; }
.stat-label { font-size: 11px; color: rgba(255,255,255,0.45); text-transform: uppercase; letter-spacing: 0.06em; margin-top: 2px; }
.stat-divider { width: 1px; height: 36px; background: rgba(255,255,255,0.15); }

.hero-text {
  position: relative;
  z-index: 2;
}

.hero-actions {
  display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
  position: relative; z-index: 3;
}

.btn-primary {
  display: inline-flex; align-items: center; gap: 8px;
  background: #FF5500; color: #fff;
  font-size: 15px; font-weight: 600;
  padding: 14px 28px; border-radius: 10px;
  text-decoration: none;
  transition: all 0.2s;
  letter-spacing: 0.01em;
}
.btn-primary:hover { background: #E04D00; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(255,85,0,0.35); }

.btn-ghost {
  display: inline-flex; align-items: center;
  color: rgba(255,255,255,0.7);
  font-size: 15px; font-weight: 500;
  text-decoration: none;
  border-bottom: 1px solid rgba(255,255,255,0.25);
  padding-bottom: 2px;
  transition: all 0.2s;
}
.btn-ghost:hover { color: #fff; border-color: #fff; }

/* Visual card */
.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
}
.visual-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 24px;
  padding: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  backdrop-filter: blur(12px);
  position: relative;
  z-index: 2;
}
.visual-logo { width: 280px; max-width: 100%; border-radius: 12px; }
.visual-tag {
  display: flex; align-items: center; gap: 6px;
  background: rgba(255,255,255,0.08);
  padding: 8px 16px; border-radius: 100px;
  font-size: 12px; color: rgba(255,255,255,0.7);
}

.deco-circle {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(255,85,0,0.2);
  z-index: 0;
  pointer-events: none;
}
.deco-1 { width: 340px; height: 340px; top: -40px; right: -40px; }
.deco-2 { width: 220px; height: 220px; bottom: -20px; left: -20px; border-color: rgba(255,255,255,0.06); }

@media (max-width: 900px) {
  .hero-inner { grid-template-columns: 1fr; gap: 48px; padding: 60px 16px; }
  .hero-visual { display: none; }
  .hero-title { font-size: 40px; }
}
</style>
