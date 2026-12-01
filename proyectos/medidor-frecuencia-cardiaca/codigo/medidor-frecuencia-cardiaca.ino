#include <LiquidCrystal.h>

//                RS,E,D4,D5,D6,D7
LiquidCrystal lcd(12,11,6,5,4,3);

int pulsePin = 0;
// Estas variables son volatiles
volatile int BPM;
volatile int Signal;
volatile int IBI = 600;
volatile boolean Pulse = false;
volatile boolean QS = false;

byte heart[8] = {
  0b00000,
  0b01010,
  0b11111,
  0b11111,
  0b11111,
  0b01110,
  0b00100,
  0b00000
};

void setup() {
  lcd.begin(16,2);
  lcd.createChar(0, heart);
  pinMode(13, OUTPUT);
  pinMode(2,OUTPUT);
  Serial.begin(9600);
  interruptSetup();

}

void loop() {
  int pulso = analogRead(A0);
  if (pulso >= 530 && BPM <= 201) {
    digitalWrite(13, HIGH);
    digitalWrite(2,HIGH);
    lcd.setCursor(9,0);
    lcd.write(byte(0));
  }
  else{
    digitalWrite(13, LOW);
    digitalWrite(2,LOW);
    lcd.setCursor(9,0);
    lcd.write(" ");
  }

  lcd.setCursor(1,0);
  lcd.write("BPM= ");
  lcd.print(BPM);
  lcd.write("   ");
  //lcd.write(byte(0));

  //Serial.print("BPM = ");
  //Serial.println(pulso);
  if (QS == true){
    QS = false;
  }

}
