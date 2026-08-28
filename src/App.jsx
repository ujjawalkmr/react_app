import { useEffect, useState } from "react";
import mqttClient from "./mqtt";
import "./App.css";

const DISCOVERY_TOPIC = "esp/devices/+";

const RELAYS = [
  { id: 1, name: "Relay 1" },
  { id: 2, name: "Relay 2" },
  { id: 3, name: "Relay 3" },
  { id: 4, name: "Relay 4" },
  { id: 5, name: "Relay 5" },
  { id: 6, name: "Relay 6" },
];

function App() {
  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState(null);

  const [relayStates, setRelayStates] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
    5: null,
    6: null,
  });

  const [selectedRelay, setSelectedRelay] = useState(1);
  const [mqttConnected, setMqttConnected] = useState(false);

  // =====================================================
  // MQTT
  // =====================================================

  useEffect(() => {
    const handleConnect = () => {
      console.log("MQTT CONNECTED");

      setMqttConnected(true);

      mqttClient.subscribe(
        DISCOVERY_TOPIC,
        (error) => {
          if (error) {
            console.error(
              "Discovery subscribe error:",
              error
            );
          } else {
            console.log(
              "Subscribed:",
              DISCOVERY_TOPIC
            );
          }
        }
      );
    };

    const handleMessage = (topic, payload) => {
      const message = payload.toString().trim();

      console.log("MQTT RX");
      console.log("Topic:", topic);
      console.log("Message:", message);

      // =================================================
      // DEVICE DISCOVERY
      // =================================================

      if (topic.startsWith("esp/devices/")) {
        try {
          const device = JSON.parse(message);

          if (!device.mac) {
            return;
          }

          setDevices((previous) => {
            const existing = previous.find(
              (item) => item.mac === device.mac
            );

            if (existing) {
              return previous.map((item) =>
                item.mac === device.mac
                  ? { ...item, ...device }
                  : item
              );
            }

            return [...previous, device];
          });

          // Automatically select first device
          setSelectedDevice((current) => {
            if (current) {
              return current;
            }

            return device;
          });

        } catch (error) {
          console.error(
            "Invalid device discovery:",
            error
          );
        }

        return;
      }

      // =================================================
      // SELECTED DEVICE
      // =================================================

      if (!selectedDevice) {
        return;
      }

      const mac = selectedDevice.mac;

      // =================================================
      // DEVICE INFO
      // =================================================

      if (
        topic === `${mac}/device/info`
      ) {
        try {
          const deviceInfo =
            JSON.parse(message);

          setDevices((previous) =>
            previous.map((device) =>
              device.mac === mac
                ? {
                    ...device,
                    ...deviceInfo,
                  }
                : device
            )
          );

          setSelectedDevice((current) =>
            current
              ? {
                  ...current,
                  ...deviceInfo,
                }
              : current
          );

        } catch (error) {
          console.error(
            "Invalid device info:",
            error
          );
        }

        return;
      }

      // =================================================
      // RELAY STATUS
      // =================================================

      RELAYS.forEach((relay) => {
        const statusTopic =
          `${mac}/relay${relay.id}/stat`;

        if (topic === statusTopic) {
          const status =
            message.toUpperCase();

          if (
            status === "ON" ||
            status === "OFF"
          ) {
            setRelayStates((previous) => ({
              ...previous,
              [relay.id]: status,
            }));
          }
        }
      });
    };

    const handleError = (error) => {
      console.error("MQTT ERROR:", error);
    };

    const handleClose = () => {
      console.log("MQTT DISCONNECTED");
      setMqttConnected(false);
    };

    mqttClient.on(
      "connect",
      handleConnect
    );

    mqttClient.on(
      "message",
      handleMessage
    );

    mqttClient.on(
      "error",
      handleError
    );

    mqttClient.on(
      "close",
      handleClose
    );

    if (mqttClient.connected) {
      handleConnect();
    }

    return () => {
      mqttClient.removeListener(
        "connect",
        handleConnect
      );

      mqttClient.removeListener(
        "message",
        handleMessage
      );

      mqttClient.removeListener(
        "error",
        handleError
      );

      mqttClient.removeListener(
        "close",
        handleClose
      );
    };
  }, [selectedDevice]);

  // =====================================================
  // WHEN DEVICE CHANGES
  // =====================================================

  useEffect(() => {
    if (!selectedDevice) {
      return;
    }

    const mac = selectedDevice.mac;

    console.log(
      "Selected device:",
      mac
    );

    // Clear old relay statuses
    setRelayStates({
      1: null,
      2: null,
      3: null,
      4: null,
      5: null,
      6: null,
    });

    // Subscribe to device info
    mqttClient.subscribe(
      `${mac}/device/info`
    );

    // Subscribe to all relay statuses
    RELAYS.forEach((relay) => {
      mqttClient.subscribe(
        `${mac}/relay${relay.id}/stat`
      );
    });

  }, [selectedDevice]);

  // =====================================================
  // SELECT DEVICE
  // =====================================================

  const changeDevice = (event) => {
    const mac = event.target.value;

    const device = devices.find(
      (item) => item.mac === mac
    );

    if (device) {
      setSelectedDevice(device);
    }
  };

  // =====================================================
  // SEND RELAY COMMAND
  // =====================================================

  const sendRelayCommand = (command) => {
    if (!mqttClient.connected) {
      alert("MQTT is not connected.");
      return;
    }

    if (!selectedDevice) {
      alert("Please select a device.");
      return;
    }

    const mac = selectedDevice.mac;

    const topic =
      `${mac}/relay${selectedRelay}/cmd`;

    console.log("MQTT TX");
    console.log("Topic:", topic);
    console.log("Command:", command);

    mqttClient.publish(
      topic,
      command
    );
  };

  // =====================================================
  // CURRENT RELAY
  // =====================================================

  const selectedStatus =
    relayStates[selectedRelay];

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="app">

      {/* ================================================
          HEADER
      ================================================= */}

      <header className="app-header">

        <div>
          <h1>ESP Control</h1>

          <div
            className={
              mqttConnected
                ? "mqtt-status connected"
                : "mqtt-status disconnected"
            }
          >
            <span className="status-dot"></span>

            {mqttConnected
              ? "MQTT Connected"
              : "MQTT Disconnected"}
          </div>
        </div>

      </header>


      <main className="container">

        {/* ==============================================
            DEVICE SELECT
        =============================================== */}

        <section className="card">

          <h2>Select Device</h2>

          <div className="relay-selector">

            <label>
              Device
            </label>

            <select
              value={
                selectedDevice?.mac || ""
              }
              onChange={changeDevice}
            >

              {devices.length === 0 && (
                <option value="">
                  Searching for devices...
                </option>
              )}

              {devices.map((device) => (
                <option
                  key={device.mac}
                  value={device.mac}
                >
                  {device.deviceName ||
                    device.mac}
                </option>
              ))}

            </select>

          </div>

          {selectedDevice && (
            <div className="mac-value">
              MAC: {selectedDevice.mac}
            </div>
          )}

        </section>


        {/* ==============================================
            DEVICE INFO
        =============================================== */}

        <section className="card">

          <h2>Device Info</h2>

          <div className="device-info">

            <div className="info-row">
              <span>Device Name</span>

              <strong>
                {selectedDevice?.deviceName ||
                  "--"}
              </strong>
            </div>


            <div className="info-row">
              <span>Device ID</span>

              <strong>
                {selectedDevice?.deviceId ||
                  "--"}
              </strong>
            </div>


            <div className="info-row">
              <span>IP Address</span>

              <strong>
                {selectedDevice?.ip ||
                  "--"}
              </strong>
            </div>


            <div className="info-row">
              <span>MAC</span>

              <strong>
                {selectedDevice?.mac ||
                  "--"}
              </strong>
            </div>


            <div className="info-row">
              <span>LoRa Status</span>

              <strong
                className={
                  selectedDevice?.lora ===
                  "Connected"
                    ? "status-connected"
                    : ""
                }
              >
                {selectedDevice?.lora ===
                "Connected"
                  ? "● Connected"
                  : selectedDevice?.lora ||
                    "--"}
              </strong>
            </div>

          </div>


          {/* ============================================
              RELAY GRID
          ============================================= */}

          <h3>Relay Status</h3>

          <div className="relay-grid">

            {RELAYS.map((relay) => {
              const state =
                relayStates[relay.id];

              return (
                <div
                  className="relay-status"
                  key={relay.id}
                >

                  <span>
                    {relay.name}
                  </span>

                  <strong
                    className={
                      state === "ON"
                        ? "relay-on"
                        : state === "OFF"
                        ? "relay-off"
                        : "relay-unavailable"
                    }
                  >

                    {state === "ON"
                      ? "● ON"
                      : state === "OFF"
                      ? "● OFF"
                      : "--"}

                  </strong>

                </div>
              );
            })}

          </div>

        </section>


        {/* ==============================================
            CONTROL
        =============================================== */}

        <section className="card">

          <h2>Relay Control</h2>

          <div className="relay-selector">

            <label>
              Select Relay
            </label>

            <select
              value={selectedRelay}
              onChange={(event) =>
                setSelectedRelay(
                  Number(event.target.value)
                )
              }
            >

              {RELAYS.map((relay) => (
                <option
                  key={relay.id}
                  value={relay.id}
                >
                  {relay.name}
                </option>
              ))}

            </select>

          </div>


          {/* CURRENT STATUS */}

          <div className="current-status">

            <label>
              Current Status
            </label>

            <div className="status-box">

              <span>
                Relay {selectedRelay}
              </span>

              <strong
                className={
                  selectedStatus === "ON"
                    ? "relay-on"
                    : selectedStatus === "OFF"
                    ? "relay-off"
                    : "relay-unavailable"
                }
              >
                {selectedStatus === "ON"
                  ? "● ON"
                  : selectedStatus === "OFF"
                  ? "● OFF"
                  : "--"}
              </strong>

            </div>

          </div>


          {/* BUTTONS */}

          <div className="control-buttons">

            <button
              className="btn-on"
              onClick={() =>
                sendRelayCommand("ON")
              }
            >
              ON
            </button>


            <button
              className="btn-off"
              onClick={() =>
                sendRelayCommand("OFF")
              }
            >
              OFF
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;