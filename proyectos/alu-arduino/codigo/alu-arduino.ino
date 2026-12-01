// ALU de 4 bits con Arduino UNO
// Lee dos números con DIP switches, elige la operación con un tercero
// y muestra el resultado en binario con 4 LEDs.

// Pines de los DIP switches
int dip1[4] = {13, 12, 11, 10}; // Primer número (A)
int dip2[4] = {9, 8, 7, 6};     // Segundo número (B)
int dip3[2] = {5, 4};           // Operación

// Pines de los LEDs
int leds[4] = {A0, A1, A2, A3};

void setup() {
  // Configuración de entradas y salidas
  for (int i = 0; i < 4; i++) {
    pinMode(dip1[i], INPUT);
    pinMode(dip2[i], INPUT);
    pinMode(leds[i], OUTPUT);
  }
  for (int i = 0; i < 2; i++) {
    pinMode(dip3[i], INPUT);
  }
  Serial.begin(9600);
}

void loop() {
  // Se leen los números ingresados
  int numA = readDIP(dip1);
  int numB = readDIP(dip2);
  int op = readOperation(dip3);
  int result = 0;
  String operationStr;

  // Se lee qué operación se eligió y se ejecuta
  switch (op) {
    case 0:
      result = numA + numB;
      operationStr = "Suma";
      break;
    case 1:
      result = numA - numB;
      operationStr = "Resta";
      break;
    case 2:
      result = numA * numB;
      operationStr = "Multiplicacion";
      break;
    case 3:
      operationStr = "Division";
      if (numB == 0) {
        Serial.println("Error: Division entre 0");
        blinkLEDs();
        delay(1000);
        return;
      } else {
        result = numA / numB;
      }
      break;
  }

  // Se imprime el resultado y se muestra en los LEDs
  Serial.print("Operacion: ");
  Serial.print(operationStr);
  Serial.print(" | A = ");
  Serial.print(numA);
  Serial.print(" , B = ");
  Serial.print(numB);
  Serial.print(" → Resultado = ");
  Serial.println(result);

  if (result >= 0 && result <= 15) {
    showBinary(result);
  } else {
    Serial.println("Resultado excede 4 bits (mayor a 15)");
    blinkLEDs();
  }
}

// readDIP(): lee un arreglo de 4 pines y lo convierte en número
int readDIP(int pins[4]) {
  int value = 0;
  for (int i = 0; i < 4; i++) {
    if (digitalRead(pins[i]) == HIGH) {
      value |= (1 << (3 - i));
    }
  }
  return value;
}

// readOperation(): lee los 2 pines que seleccionan la operación
int readOperation(int pins[2]) {
  int op = 0;
  if (digitalRead(pins[0]) == HIGH) op |= 2;
  if (digitalRead(pins[1]) == HIGH) op |= 1;
  return op;
}

// showBinary(): enciende los LEDs según el valor binario
void showBinary(int value) {
  for (int i = 0; i < 4; i++) {
    digitalWrite(leds[i], (value >> i) & 1);
  }
}

// blinkLEDs(): los LEDs parpadean 3 veces cuando hay un error
void blinkLEDs() {
  for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 4; j++) {
      digitalWrite(leds[j], HIGH);
    }
    delay(250);
    for (int j = 0; j < 4; j++) {
      digitalWrite(leds[j], LOW);
    }
    delay(250);
  }
}
