/*
  DN1010 Experimental Interaction, Jason 2026
  Week 11 - Physical Computing
*/

// ====== Reference Libraries ======
#include <Arduino.h>
#include <U8g2lib.h>
#include <Wire.h>

// ====== Set OLED Pins ======
#define SDA_PIN 5
#define SCL_PIN 6

U8G2_SSD1306_72X40_ER_F_HW_I2C u8g2(U8G2_R0, /* reset=*/ U8X8_PIN_NONE);  // 0.42" OLED

void setup(void) {
  Wire.begin(SDA_PIN, SCL_PIN);
  u8g2.begin();
}

void loop(void) {
  // clear the internal memory
  u8g2.clearBuffer();        
  // choose a suitable font         
  u8g2.setFont(u8g2_font_ncenB08_tr); 
  // write something to the internal memory
  u8g2.drawStr(0,10,"^__^");  
  u8g2.drawStr(0,20,"|--|?");
  u8g2.drawStr(0,30,"[___]");
  u8g2.drawStr(0,40,"|  |");
  // transfer internal memory to the display
  u8g2.sendBuffer();                  
  delay(1000);  
}