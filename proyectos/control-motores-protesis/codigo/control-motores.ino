#include <Servo.h>

// Definición de pines
const int pinS1 = 5;
const int pinS2 = 4;
const int pinS3 = 3;
const int pinS4 = 2;

Servo servoM1; // pin 6
Servo servoM2; // pin 9
Servo servoM3; // pin 10
Servo servoM4; // pin 11

// Pines de servos
const int pinM1 = 6;
const int pinM2 = 9;
const int pinM3 = 10;
const int pinM4 = 11;

// Ángulos para encender y apagar el servo (pueden ajustarse)
const int servoON = 90;  // Motor en funcionamiento
const int servoOFF = 0;  // Motor apagado

void setup() {
  pinMode(pinS1, INPUT_PULLUP);
  pinMode(pinS2, INPUT_PULLUP);
  pinMode(pinS3, INPUT_PULLUP);
  pinMode(pinS4, INPUT_PULLUP);

  servoM1.attach(pinM1);
  servoM2.attach(pinM2);
  servoM3.attach(pinM3);
  servoM4.attach(pinM4);

  // Inicializar motores apagados
  servoM1.write(servoOFF);
  servoM2.write(servoOFF);
  servoM3.write(servoOFF);
  servoM4.write(servoOFF);
}

void loop() {
  // Leer estado de interruptores (activos a LOW por INPUT_PULLUP)
  bool S1 = digitalRead(pinS1) == LOW ? 1 : 0;
  bool S2 = digitalRead(pinS2) == LOW ? 1 : 0;
  bool S3 = digitalRead(pinS3) == LOW ? 1 : 0;
  bool S4 = digitalRead(pinS4) == LOW ? 1 : 0;

  bool M1_logic = S1 && S2;
  bool ParoTotal = (S3 && S4) || (M1_logic && S4);

  bool M1 = M1_logic && !ParoTotal;
  bool M2 = M1;
  bool M3 = S3 && !ParoTotal;
  bool M4 = S4 && !ParoTotal;

  // Control servos (ángulos)
  servoM1.write(M1 ? servoON : servoOFF);
  servoM2.write(M2 ? servoON : servoOFF);
  servoM3.write(M3 ? servoON : servoOFF);
  servoM4.write(M4 ? servoON : servoOFF);

  delay(100); // pequeña demora para estabilidad
}
