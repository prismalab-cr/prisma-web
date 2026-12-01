// Recordatorio de medicamentos según condiciones fisiológicas (Arduino UNO)
// Vigila pulso, temperatura y GSP; si algo sale de rango suena la alarma
// y el evento se guarda en la EEPROM como confirmado o ignorado.

#include <EEPROM.h>

// Pines
const int LED_PULSO = 3;          // LED para pulsos fuera de rango
const int LED_TEMP = 4;           // LED para fiebre
const int LED_GSP = 5;            // LED para estrés
const int BUZZER = 6;             // Buzzer

const int BOTON_CONFIRMAR = 7;    // Confirmar alarma
const int BOTON_IGNORAR = 8;      // Ignorar alarma
const int BOTON_MOSTRAR = 9;      // Mostrar eventos

const int POT_PULSO = A0;         // Potenciómetro simula pulsos
const int POT_TEMP = A1;          // Potenciómetro simula temperatura
const int PHOTO_GSP = A2;         // Fotoresistor simula GSP

// Umbrales
const float TEMP_UMBRAL = 38.0;
const int PULSO_MAX = 100;
const int PULSO_MIN = 50;
const int GSP_UMBRAL = 400;

// EEPROM
const int MAX_EVENTOS = 20;
const int TAM_EVENTO = 8;

// Enumeraciones
enum TipoEvento { NING=0, FIEBRE=1, TAQUICARDIA=2, ESTRES=3 };
enum EstadoAlarma { NINGUNO=0, CONFIRMADO=1, IGNORADO=2 };

// Evento
class Evento {
  public:
    byte tipo;
    int pulso;
    int temp;   // temperatura *10
    int gsp;
    byte estado;

    Evento() {
      tipo = NING;
      pulso = 0;
      temp = 0;
      gsp = 0;
      estado = NINGUNO;
    }

    Evento(byte t, int p, int tp, int g, byte e) {
      tipo = t;
      pulso = p;
      temp = tp;
      gsp = g;
      estado = e;
    }
};

// Sistema
class SistemaMonitoreo {
  private:
    Evento eventos[MAX_EVENTOS];
    int eventosGuardados;

  public:
    SistemaMonitoreo() {
      eventosGuardados = 0;
      cargarEventosDesdeEEPROM();
    }

    void leerSensores(float &temp, int &pulso, int &gsp) {
      pulso = map(analogRead(POT_PULSO), 0, 1023, 1, 200);
      temp = map(analogRead(POT_TEMP), 0, 1023, 350, 420) / 10.0;
      gsp = analogRead(PHOTO_GSP);
    }

    void guardarEvento(byte tipo, int pulso, int temp, int gsp, byte estado) {
      // Si ya llegamos a 20 eventos, volvemos a escribir desde el inicio
      if (eventosGuardados >= MAX_EVENTOS) {
        eventosGuardados = 0;
      }

      Evento ev(tipo, pulso, temp, gsp, estado);
      eventos[eventosGuardados] = ev;

      int addr = eventosGuardados * TAM_EVENTO;

      EEPROM.update(addr, ev.tipo);
      EEPROM.update(addr+1, highByte(ev.pulso));
      EEPROM.update(addr+2, lowByte(ev.pulso));
      EEPROM.update(addr+3, highByte(ev.temp));
      EEPROM.update(addr+4, lowByte(ev.temp));
      EEPROM.update(addr+5, highByte(ev.gsp));
      EEPROM.update(addr+6, lowByte(ev.gsp));
      EEPROM.update(addr+7, ev.estado);

      eventosGuardados++;
    }

    void cargarEventosDesdeEEPROM() {
      eventosGuardados = 0;
      for (int i=0; i<MAX_EVENTOS; i++) {
        int addr = i * TAM_EVENTO;
        byte t = EEPROM.read(addr);
        if (t == NING) break;
        int pulso = (EEPROM.read(addr+1) << 8) | EEPROM.read(addr+2);
        int temp = (EEPROM.read(addr+3) << 8) | EEPROM.read(addr+4);
        int gsp = (EEPROM.read(addr+5) << 8) | EEPROM.read(addr+6);
        byte est = EEPROM.read(addr+7);
        eventos[i] = Evento(t, pulso, temp, gsp, est);
        eventosGuardados++;
      }
    }

    void mostrarEventosSerial() {
      Serial.println("\n=== EVENTOS ALMACENADOS ===");
      if (eventosGuardados == 0) {
        Serial.println("No hay eventos.");
        return;
      }
      for (int i=0; i<eventosGuardados; i++) {
        Serial.print("Tipo: ");
        if (eventos[i].tipo == FIEBRE) Serial.print("Fiebre");
        else if (eventos[i].tipo == TAQUICARDIA) Serial.print("Taquicardia");
        else if (eventos[i].tipo == ESTRES) Serial.print("Estres");

        Serial.print(" | ppm: ");
        Serial.print(eventos[i].pulso);

        Serial.print(", temperatura: ");
        Serial.print(eventos[i].temp/10.0);

        Serial.print(", GSP: ");
        Serial.print(eventos[i].gsp);

        Serial.print(" | Estado: ");
        if (eventos[i].estado == CONFIRMADO) Serial.println("Confirmado");
        else if (eventos[i].estado == IGNORADO) Serial.println("Ignorado");
        else Serial.println("Ninguno");
      }
    }
};

SistemaMonitoreo sistema;

// Variables globales
float ultimaTemp = 0;
int ultimoPulso = 0;
int ultimoGsp = 0;
bool alarmaActiva = false;
byte alarmaTipo = NING;

// Estados anteriores botones
int lastConfirmar = HIGH;
int lastIgnorar = HIGH;
int lastMostrar = HIGH;

void setup() {
  Serial.begin(9600);

  pinMode(LED_PULSO, OUTPUT);
  pinMode(LED_TEMP, OUTPUT);
  pinMode(LED_GSP, OUTPUT);
  pinMode(BUZZER, OUTPUT);

  pinMode(BOTON_CONFIRMAR, INPUT_PULLUP);
  pinMode(BOTON_IGNORAR, INPUT_PULLUP);
  pinMode(BOTON_MOSTRAR, INPUT_PULLUP);

  Serial.println("Sistema iniciado.");
}

void loop() {
  static unsigned long lastCheck = 0;
  unsigned long ahora = millis();

  // Leer sensores y actualizar LEDs cada 0.5s
  if (ahora - lastCheck >= 500) {
    lastCheck = ahora;

    sistema.leerSensores(ultimaTemp, ultimoPulso, ultimoGsp);

    // Verificar si cada señal está fuera de rango
    bool pulsoFuera = (ultimoPulso > PULSO_MAX || ultimoPulso < PULSO_MIN);
    bool tempFuera = (ultimaTemp > TEMP_UMBRAL);
    bool gspFuera = (ultimoGsp < GSP_UMBRAL);

    digitalWrite(LED_PULSO, pulsoFuera ? HIGH : LOW);
    digitalWrite(LED_TEMP, tempFuera ? HIGH : LOW);
    digitalWrite(LED_GSP, gspFuera ? HIGH : LOW);

    // Buzzer se enciende si cualquiera está fuera de rango
    if (pulsoFuera || tempFuera || gspFuera) {
      alarmaActiva = true;
      if (tempFuera)       alarmaTipo = FIEBRE;
      else if (pulsoFuera) alarmaTipo = TAQUICARDIA;
      else if (gspFuera)   alarmaTipo = ESTRES;
      digitalWrite(BUZZER, HIGH);
    } else {
      alarmaActiva = false;
      alarmaTipo = NING;
      digitalWrite(BUZZER, LOW);
    }
  }

  // Leer botones
  int btnConfirmar = digitalRead(BOTON_CONFIRMAR);
  int btnIgnorar = digitalRead(BOTON_IGNORAR);
  int btnMostrar = digitalRead(BOTON_MOSTRAR);

  // Confirmar
  if (alarmaActiva && btnConfirmar == LOW && lastConfirmar == HIGH) {
    sistema.guardarEvento(alarmaTipo, ultimoPulso, (int)(ultimaTemp*10), ultimoGsp, CONFIRMADO);
    Serial.println("Alarma confirmada y guardada.");
  }

  // Ignorar
  if (alarmaActiva && btnIgnorar == LOW && lastIgnorar == HIGH) {
    sistema.guardarEvento(alarmaTipo, ultimoPulso, (int)(ultimaTemp*10), ultimoGsp, IGNORADO);
    Serial.println("Alarma ignorada y guardada.");
  }

  // Mostrar eventos
  if (btnMostrar == LOW && lastMostrar == HIGH) {
    sistema.mostrarEventosSerial();
  }

  // Actualizar estados anteriores
  lastConfirmar = btnConfirmar;
  lastIgnorar = btnIgnorar;
  lastMostrar = btnMostrar;
}
