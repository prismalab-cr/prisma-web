// Detector de caídas con Arduino UNO, LCD I2C y EEPROM
// Fragmentos tal como aparecen en el informe. Las funciones marcadas
// con { ... } se describen en el informe pero su cuerpo no se incluyó.

// 1. Librerías y configuración inicial
#include <Wire.h>              // comunicación I2C, usada para el LCD
#include <LiquidCrystal_I2C.h> // control de un LCD con interfaz I2C
#include <EEPROM.h>            // datos que se guardan aunque el Arduino se apague

const int potPin    = A0;      // potenciómetro que simula el sensor de caída
const int buzzerPin = 2;
const int ledPin    = 3;
const int btnOK     = 4;       // activo en LOW
const int btnShow   = 5;       // activo en LOW

const int UMBRAL_CAIDA = 800;
const unsigned long TIEMPO_CAIDA     = 500;  // ms para confirmar caída
const unsigned long TIEMPO_RESPUESTA = 1000; // ms para responder

// 2. Estructuras guardadas en la EEPROM
struct Evento {
  uint32_t t_s;      // segundos desde arranque
  uint8_t  conDanio; // 1=MAL, 0=OK
  uint8_t  _pad[3];  // padding -> 8 bytes
};

struct Header {
  uint32_t magic;    // 0xBEEFCAFE
  uint16_t version;  // 1
  uint16_t capacity; // SIEMPRE 20
  uint16_t writeIdx; // 0..19 (próximo a escribir)
  uint16_t count;    // 0..20 (cuántos válidos)
};

const uint32_t MAGIC          = 0xBEEFCAFE;
const uint16_t VERSION        = 1;
const uint16_t CAPACITY_FIXED = 20;

const size_t HDR_ADDR     = 0;
const size_t HDR_SIZE     = sizeof(Header);
const size_t BASE_ADDR    = HDR_SIZE; // inicio de eventos
const size_t BYTES_NEEDED = HDR_SIZE + CAPACITY_FIXED * sizeof(Evento);

Header hdr;

// 3. Pantalla LCD
LiquidCrystal_I2C* lcd = nullptr; // se crea cuando se encuentra la pantalla
bool lcd_ok = false;
uint8_t lcd_addr = 0;

void lcdMsg(const String& l1, const String& l2 = "") { ... } // mensaje en LCD y Serial
bool detectLCD(uint8_t &addr_out) { ... }                   // busca la dirección I2C del LCD
void initLCD() { ... }                                      // inicializa la pantalla

// 4. Funciones EEPROM
size_t recAddr(uint16_t idx) { return BASE_ADDR + (size_t)idx * sizeof(Evento); }

void eepromWriteHeader() { EEPROM.put(HDR_ADDR, hdr); }
void eepromReadHeader()  { EEPROM.get(HDR_ADDR, hdr); }
void eepromWriteEvento(uint16_t idx, const Evento &ev) { EEPROM.put(recAddr(idx), ev); }
void eepromReadEvento(uint16_t idx, Evento &ev)        { EEPROM.get(recAddr(idx), ev); }

void eepromInitFixed20() { ... } // prepara el buffer circular de 20 eventos

// 5. Estado de ejecución
bool posibleCaida = false;
bool eventoActivo = false;
unsigned long tiempoCaida = 0;
unsigned long tiempoEvento = 0;

// 6. Lógica de eventos
void guardarEvento(bool conDanio) { ... }   // guarda tiempo y estado (OK/MAL)
void activarEvento(int lecturaPot) { ... }  // enciende LED y buzzer
void apagarAlarma() { ... }                 // apaga buzzer y LED
void mostrarEventos() { ... }               // historial, del más antiguo al más reciente

// 7. Setup
void setup() {
  Serial.begin(9600);
  Wire.begin();

  if (detectLCD(lcd_addr)) { initLCD(); lcdMsg("Sistema listo"); }

  eepromInitFixed20();

  pinMode(buzzerPin, OUTPUT);
  pinMode(ledPin, OUTPUT);
  pinMode(btnOK, INPUT);
  pinMode(btnShow, INPUT);
}

// 8. Loop principal
void loop() {
  int lectura = analogRead(potPin);
  unsigned long ahora = millis();

  if (lectura > UMBRAL_CAIDA) { ... }  // si se mantiene 0.5 s, activa el evento
  else { posibleCaida = false; }

  if (eventoActivo) { ... }            // espera OK; si no responde a tiempo, marca MAL

  if (digitalRead(btnShow) == LOW) { mostrarEventos(); delay(500); }
}
