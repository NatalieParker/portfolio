"use client";

import { useEffect, useRef, useState } from "react";

const durationSeconds = 4;
const accelerationTicks = [2, 1, 0, -1, -2];

const samples = Array.from({ length: 120 }, (_, index) => {
  const time = index / 119;
  const burst = Math.exp(-((time - 0.49) ** 2) / 0.053);
  return (
    Math.sin(time * 28) * 1.24 * burst +
    Math.sin(time * 69) * 0.208 +
    Math.sin(time * 143) * 0.088
  );
});

type MotionChart = {
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  grid: string;
  text: string;
  trace: string;
};

type ReplayStatus = "ready" | "playing" | "complete" | "unavailable";

const announcements: Record<ReplayStatus, string> = {
  ready: "",
  playing: "Playing sample motion signal.",
  complete: "Sample motion replay complete.",
  unavailable: "The motion chart is unavailable in this browser.",
};

function drawSignal(chart: MotionChart, progress: number) {
  const { context, width, height } = chart;
  const left = 28;
  const right = width - 14;
  const top = 12;
  const bottom = height - 28;
  const plotHeight = bottom - top;

  context.clearRect(0, 0, width, height);
  context.font = "12px Consolas, monospace";
  context.fillStyle = chart.text;
  context.strokeStyle = chart.grid;
  context.lineWidth = 0.75;
  context.textAlign = "right";
  context.textBaseline = "middle";

  for (const tick of accelerationTicks) {
    const y = top + ((2 - tick) / 4) * plotHeight;
    context.beginPath();
    context.moveTo(left, y);
    context.lineTo(right, y);
    context.stroke();
    context.fillText(String(tick), left - 8, y);
  }

  context.textAlign = "center";
  context.textBaseline = "top";
  for (let second = 0; second <= durationSeconds; second++) {
    const x = left + (second / durationSeconds) * (right - left);
    context.beginPath();
    context.moveTo(x, top);
    context.lineTo(x, bottom);
    context.stroke();
    context.fillText(`${second}s`, x, bottom + 8);
  }

  context.beginPath();
  context.strokeStyle = chart.trace;
  context.lineWidth = 2.4;
  context.lineJoin = "round";
  const lastIndex = samples.length - 1;
  const visibleIndex = Math.floor(progress * lastIndex);
  for (let index = 0; index <= visibleIndex; index++) {
    const x = left + (index / lastIndex) * (right - left);
    const y = top + ((2 - samples[index]) / 4) * plotHeight;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.stroke();
}

export default function MotionReplay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<MotionChart | null>(null);
  const progress = useRef(1);
  const frameId = useRef<number | null>(null);
  const [status, setStatus] = useState<ReplayStatus>("ready");

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const style = getComputedStyle(canvas);
    const colors = {
      grid: style.getPropertyValue("--on-dark-line").trim(),
      text: style.getPropertyValue("--on-dark-muted").trim(),
      trace: style.getPropertyValue("--highlight").trim(),
    };

    const resizeChart = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;

      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const chart = { context: context, width, height, ...colors };
      chartRef.current = chart;
      drawSignal(chart, progress.current);
    };

    resizeChart();
    const observer = new ResizeObserver(resizeChart);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      if (frameId.current !== null) {
        cancelAnimationFrame(frameId.current);
        frameId.current = null;
      }
      chartRef.current = null;
    };
  }, []);

  function playSample() {
    const chart = chartRef.current;
    if (!chart) {
      setStatus("unavailable");
      return;
    }

    if (frameId.current !== null) {
      cancelAnimationFrame(frameId.current);
      frameId.current = null;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      progress.current = 1;
      drawSignal(chart, progress.current);
      setStatus("complete");
      return;
    }

    setStatus("playing");
    progress.current = 0;
    drawSignal(chart, progress.current);
    const started = performance.now();

    function animate(now: number) {
      const currentChart = chartRef.current;
      if (!currentChart) return;

      progress.current = reducedMotion.matches
        ? 1
        : Math.min((now - started) / (durationSeconds * 1000), 1);
      drawSignal(currentChart, progress.current);
      if (progress.current < 1) {
        frameId.current = requestAnimationFrame(animate);
      } else {
        frameId.current = null;
        setStatus("complete");
      }
    }

    frameId.current = requestAnimationFrame(animate);
  }

  return (
    <figure className="motion-replay">
      <figcaption className="motion-title">
        <span>Motion signal</span>
        <span>Sample data</span>
      </figcaption>
      <p className="motion-units">Acceleration (m/s²)</p>
      <canvas
        ref={canvasRef}
        className="motion-chart"
        role="img"
        aria-label="Sample acceleration over four seconds. The motion rises and falls before settling."
      >
        Sample acceleration over four seconds.
      </canvas>
      <div className="motion-controls">
        <span>Illustrative replay · no phone needed</span>
        <button type="button" onClick={playSample} disabled={status === "unavailable"}>
          {status === "ready" ? "Play sample" : "Replay sample"}
        </button>
      </div>
      <p className={status === "unavailable" ? "motion-units" : "motion-status"} role="status">
        {announcements[status]}
      </p>
    </figure>
  );
}
