import { Text, View } from "react-native";
import { CartesianChart, Line } from "victory-native";
import React, { useEffect, useRef, useState } from "react";

const POINTS = 100;
const AMPLITUDE = 2;
const FREQUENCY = 1;

function generateData(phase: number) {
  return Array.from({ length: POINTS }, (_, i) => {
    const x = (i / (POINTS - 1)) * 4 * Math.PI;
    return {
      x,
      sine: AMPLITUDE * Math.sin(FREQUENCY * x + phase),
      cosine: AMPLITUDE * Math.cos(FREQUENCY * x + phase),
      curve:
        AMPLITUDE *
        Math.sin(FREQUENCY * x + phase) *
        Math.cos(FREQUENCY * x + phase),
      another:
        AMPLITUDE *
        Math.sin(FREQUENCY * x + phase) *
        Math.sin(FREQUENCY * x + phase),
    };
  });
}

export default function Index() {
  const [_phase, setPhase] = useState(0);
  const [data, setData] = useState(() => generateData(0));
  const requestRef = useRef<number>(null);

  useEffect(() => {
    const animate = () => {
      setPhase((prev) => {
        const next = prev + 0.05;
        setData(generateData(next));
        return next;
      });
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <View style={{ flex: 1, gap: 12 }}>
      <CartesianChart data={data} xKey="x" yKeys={["sine"]}>
        {({ points }) => (
          <>
            <Line points={points.sine} />
          </>
        )}
      </CartesianChart>
      <CartesianChart data={data} xKey="x" yKeys={["cosine"]}>
        {({ points }) => (
          <>
            <Line points={points.cosine} />
          </>
        )}
      </CartesianChart>
      <CartesianChart data={data} xKey="x" yKeys={["curve"]}>
        {({ points }) => (
          <>
            <Line points={points.curve} />
          </>
        )}
      </CartesianChart>
      <CartesianChart data={data} xKey="x" yKeys={["another"]}>
        {({ points }) => (
          <>
            <Line points={points.another} />
          </>
        )}
      </CartesianChart>
    </View>
  );
}
