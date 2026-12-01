// Monitor de temperatura corporal con Arduino UNO
// Un potenciómetro en A0 simula el sensor (30.0 a 42.0 °C).
// LED amarillo: hipotermia · LED verde: normal · LED rojo + buzzer: fiebre.

class Temperatura {
  public:
    float escalar(int valor) {
      return map(valor, 0, 1023, 300, 420) / 10.0; // convierte a 30.0 - 42.0 ºC
    }
};

class Alarmas {
    int ledRojo, ledAmarillo, ledVerde, buzzer;
  public:
    Alarmas(int r, int a, int v, int b) {
      ledRojo = r; ledAmarillo = a; ledVerde = v; buzzer = b;
      pinMode(ledRojo, OUTPUT);
      pinMode(ledAmarillo, OUTPUT);
      pinMode(ledVerde, OUTPUT);
      pinMode(buzzer, OUTPUT);
    }

    void mostrarEstado(float temp, bool buzzerActivo) {
      apagarTodo();
      if (temp < 36.5) {
        parpadear(ledAmarillo);
        if (buzzerActivo) sonar();
      } else if (temp <= 37.7) {
        parpadear(ledVerde, 2000);
        noTone(buzzer);
      } else {
        parpadear(ledRojo);
        if (buzzerActivo) sonar();
      }
    }

  private:
    void parpadear(int pin, int tiempo = 1000) {
      digitalWrite(pin, HIGH);
      delay(tiempo);
      digitalWrite(pin, LOW);
      delay(1000);
    }
    void sonar() {
      tone(buzzer, 1000); // 1kHz
      delay(4000);
      noTone(buzzer);
      delay(500);
    }
    void apagarTodo() {
      digitalWrite(ledRojo, LOW);
      digitalWrite(ledAmarillo, LOW);
      digitalWrite(ledVerde, LOW);
      noTone(buzzer);
    }
};

Temperatura tempObj;
Alarmas alarmas(4, 5, 6, 7); // D4, D5, D6, D7
float temperaturas[10];
int indice = 0;

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP); // Slide switch
  pinMode(3, INPUT_PULLUP); // Botón
}

void loop() {
  int lectura = analogRead(A0);
  float temp = tempObj.escalar(lectura);

  // Mostrar temperatura actual
  Serial.print("Temperatura actual: ");
  Serial.print(temp);
  Serial.println(" °C");

  bool buzzerActivo = digitalRead(2) == LOW;
  alarmas.mostrarEstado(temp, buzzerActivo);
  guardarTemperatura(temp);

  if (digitalRead(3) == LOW) {
    float promedio = calcularPromedio();
    Serial.print("Promedio de temperatura: ");
    Serial.print(promedio);
    Serial.println(" °C");
    delay(1000); // anti-rebote
  }
  delay(500); // nueva lectura cada 0.5s
}

void guardarTemperatura(float temp) {
  temperaturas[indice] = temp;
  indice = (indice + 1) % 10;
}

float calcularPromedio() {
  float suma = 0;
  for (int i = 0; i < 10; i++) {
    suma += temperaturas[i];
  }
  return suma / 10;
}
