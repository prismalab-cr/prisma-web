%% ================================
%  Modelo hemodinámico 2 estados
%  UFR -> Volumen -> PAM
%  (valores simples pero decentes)
% ================================

%% Condiciones "fisiológicas" base
PAM0 = 90;      % mmHg, presión arterial media en reposo
V0   = 0;       % volumen relativo (0 = punto de referencia)

%% Parámetros del paciente A (normal)
Kv_A  = 15;     % sensibilidad P–V  (mmHg por unidad de volumen)
tau_A = 3;      % constante de tiempo (min). Más pequeño = responde más rápido

%% Parámetros del paciente B (más sensible / frágil)
Kv_B  = 25;     % mayor cambio de presión por mismo cambio de volumen
tau_B = 4;      % respuesta un poco más lenta

%% Parámetros que realmente toca el fuzzy (UFR)
UFR_base = 0.4;   % UFR base (unidades arbitrarias, 0–1)
UFR_min  = 0.0;   % mínima permitida
UFR_max  = 0.8;   % máxima permitida

% Salida del fuzzy: -1 = bajar, 0 = igual, 1 = subir
% Esta ganancia traduce eso a cambio de UFR numérico:
UFR_step = 0.1;   % cuánto cambia la UFR cada vez
K_fuzzy  = UFR_step;
