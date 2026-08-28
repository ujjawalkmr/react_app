import mqtt from "mqtt";

const MQTT_BROKER = "wss://broker.hivemq.com:8884/mqtt";

const clientId = `react_${Math.random()
  .toString(16)
  .slice(2)}`;

const mqttClient = mqtt.connect(MQTT_BROKER, {
  clientId,
  clean: true,
  connectTimeout: 10000,
  reconnectPeriod: 1000,
});

mqttClient.on("connect", () => {
  console.log("MQTT CONNECTED");
});

mqttClient.on("reconnect", () => {
  console.log("MQTT RECONNECTING...");
});

mqttClient.on("error", (error) => {
  console.error("MQTT ERROR:", error);
});

mqttClient.on("close", () => {
  console.log("MQTT DISCONNECTED");
});

export default mqttClient;



// import mqtt from "mqtt";

// // HiveMQ WebSocket connection for browser/React
// const MQTT_BROKER = "ws://broker.hivemq.com:8000/mqtt";

// const clientId = `react_${Math.random().toString(16).slice(2)}`;

// const mqttClient = mqtt.connect(MQTT_BROKER, {
//   clientId,
//   clean: true,
//   connectTimeout: 4000,
//   reconnectPeriod: 1000,
// });

// mqttClient.on("connect", () => {
//   console.log("MQTT CONNECTED");
// });

// mqttClient.on("reconnect", () => {
//   console.log("MQTT RECONNECTING...");
// });

// mqttClient.on("error", (error) => {
//   console.error("MQTT ERROR:", error);
// });

// mqttClient.on("close", () => {
//   console.log("MQTT DISCONNECTED");
// });

// export default mqttClient;