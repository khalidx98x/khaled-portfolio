"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import styles from "@/app/preview/ink/ink.module.css";

type Audience = "organizer" | "attendee";
type Density = "focused" | "compact";

const views = {
  organizer: {
    title: "Event operations",
    subtitle: "The next decision, clearly in view.",
    navigation: ["Overview", "Attendees", "Access", "Sessions"],
    items: [
      { title: "Attendee access", detail: "Check-in and credentials", status: "Ready" },
      { title: "Session schedule", detail: "Rooms and timing", status: "Review" },
      { title: "On-site updates", detail: "Changes that need a response", status: "Open" }
    ],
    alert: "An access request needs review."
  },
  attendee: {
    title: "Your event",
    subtitle: "The next moment, easy to find.",
    navigation: ["Home", "My schedule", "Explore", "Access"],
    items: [
      { title: "My schedule", detail: "Saved sessions and moments", status: "Open" },
      { title: "Event access", detail: "Your pass and entry details", status: "Ready" },
      { title: "Around me", detail: "Places and activities", status: "Explore" }
    ],
    alert: "A session update is available."
  }
} as const;

export function InkLab() {
  const [audience, setAudience] = useState<Audience>("organizer");
  const [density, setDensity] = useState<Density>("focused");
  const [scenario, setScenario] = useState(false);
  const reducedMotion = useReducedMotion();
  const view = views[audience];

  return (
    <div className={styles.labTool}>
      <div className={styles.labControls}>
        <fieldset className={styles.controlGroup}>
          <legend>Perspective</legend>
          <div className={styles.segment}>
            {(["organizer", "attendee"] as const).map((value) => (
              <button
                aria-pressed={audience === value}
                className={audience === value ? styles.selected : ""}
                key={value}
                onClick={() => setAudience(value)}
                type="button"
              >
                {value === "organizer" ? "Organizer" : "Attendee"}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className={styles.controlGroup}>
          <legend>Density</legend>
          <div className={styles.segment}>
            {(["focused", "compact"] as const).map((value) => (
              <button
                aria-pressed={density === value}
                className={density === value ? styles.selected : ""}
                key={value}
                onClick={() => setDensity(value)}
                type="button"
              >
                {value === "focused" ? "Focused" : "Compact"}
              </button>
            ))}
          </div>
        </fieldset>
        <button
          aria-pressed={scenario}
          className={`${styles.scenarioButton} ${scenario ? styles.scenarioSelected : ""}`}
          onClick={() => setScenario((current) => !current)}
          type="button"
        >
          <span className={styles.scenarioDot} aria-hidden="true" />
          {scenario ? "Issue on" : "Test issue"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {`${audience} view, ${density} density, ${scenario ? "issue active" : "standard scenario"}`}
      </p>
      <div className={styles.workspace}>
        <aside aria-label={`${audience} view sections`} className={styles.workspaceRail}>
          <span className={styles.workspaceMonogram} aria-hidden="true">K.</span>
          {view.navigation.map((item, index) => (
            <span className={index === 0 ? styles.railActive : ""} key={item}>{item}</span>
          ))}
        </aside>
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className={`${styles.workspaceBody} ${density === "compact" ? styles.compact : ""}`}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          key={audience}
          transition={{ duration: 0.35, ease: [0.2, 1, 0.3, 1] }}
        >
          <div className={styles.workspaceTopline}>
            <span>Interface study</span>
            <span>{audience === "organizer" ? "OPS / 01" : "APP / 02"}</span>
          </div>
          <div className={styles.workspaceHeading}>
            <div>
              <h3>{view.title}</h3>
              <p>{view.subtitle}</p>
            </div>
            <span className={styles.workspaceState}>Live view</span>
          </div>
          {scenario && (
            <div className={styles.workspaceAlert} role="status">
              <span aria-hidden="true">!</span>
              {view.alert}
            </div>
          )}
          <div className={styles.workspaceItems}>
            {view.items.map((item, index) => (
              <div className={styles.workspaceItem} key={item.title}>
                <span className={styles.itemIndex}>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
                <span className={styles.itemStatus}>{item.status}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
