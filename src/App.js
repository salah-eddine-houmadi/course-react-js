import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => setCount((c) => c + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  return (
    <div style={{ padding: 40 }}>
      <button
        onClick={() => setVisible((v) => !v)}
        style={{ padding: "8px 16px", marginBottom: 20, marginRight: 10 }}
      >
        {visible ? "Hide Box" : "Show Box"}
      </button>

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.5 }}
            style={{
              width: 200,
              height: 150,
              backgroundColor: "#4f46e5",
              borderRadius: 12,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: "bold",
              fontSize: 18,
            }}
          >
            <div>Hello!</div>
            <div style={{ marginTop: 10 }}>Timer: {count} sec</div>
            <div style={{ marginTop: 10 }}>
              <button
                onClick={() => setRunning(true)}
                style={{ marginRight: 5 }}
              >
                Start
              </button>
              <button
                onClick={() => setRunning(false)}
                style={{ marginRight: 5 }}
              >
                Stop
              </button>
              <button onClick={() => setCount(0)}>Reset</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
