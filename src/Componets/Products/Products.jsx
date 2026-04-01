import React from "react";
import Card from "../Card/Card";
import WirelessHeadphones from "../../assets/Wireless Headphones.jpg"
import SmartWatch from "../../assets/Smart Watch.jpg"
import BluetoothSpeaker from "../../assets/Bluetooth Speaker.jpg"
import GamingMouse from "../../assets/GamingMouse.jpg"
import LaptopStand from "../../assets/Laptop Stand.jfif"
import PowerBank from "../../assets/Power Bank.jpg"
import WirelessKeyboard from "../../assets/Wireless Keyboard.jpg"
import PhoneHolder from "../../assets/Phone Holder.jpg"
import USBC_Hub from "../../assets/USB-C Hub.jpg"
import LED_Desk_Lamp from "../../assets/LED Desk Lamp.jfif"

export default function Products() {
  const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation and long battery life.",
    image: WirelessHeadphones
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Stylish smartwatch with fitness tracking and heart rate monitoring.",
    image: SmartWatch
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    description: "Portable speaker with deep bass and crystal-clear sound.",
    image: BluetoothSpeaker
  },
  {
    id: 4,
    name: "Gaming Mouse",
    description: "Ergonomic gaming mouse with customizable RGB lighting.",
    image: GamingMouse
  },
  {
    id: 5,
    name: "Laptop Stand",
    description: "Adjustable aluminum stand for better posture and airflow.",
    image: LaptopStand
  },
  {
    id: 6,
    name: "Power Bank",
    description: "Fast-charging power bank with large capacity for all devices.",
    image: PowerBank
  },
  {
    id: 7,
    name: "Wireless Keyboard",
    description: "Slim and quiet keyboard with long-lasting battery.",
    image: WirelessKeyboard
  },
  {
    id: 8,
    name: "Phone Holder",
    description: "Flexible phone holder for desk or car use.",
    image: PhoneHolder
  },
  {
    id: 9,
    name: "USB-C Hub",
    description: "Multi-port hub for connecting multiple devices بسهولة.",
    image: USBC_Hub
  },
  {
    id: 10,
    name: "LED Desk Lamp",
    description: "Modern desk lamp with adjustable brightness and color modes.",
    image: LED_Desk_Lamp
  }
];
  return (
    <>
      <h1 className="text-3xl font-bold  pb-3 mb-5 text-center bg-blue-400">
        products
      </h1>
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
