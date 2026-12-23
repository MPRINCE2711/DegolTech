import { useEffect, useState } from "react";
import CounterControl from "./CounterControl.jsx";
import LiveInput from "./LiveInput.jsx";
import ToggleFeature from "./ToggleFeature.jsx";
import IntervalTimer from "./IntervalTimer.jsx";
import ActivityList from "./ActivityList.jsx";

function createEntry(message) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    message,
    time: new Date().toLocaleTimeString(),
  };
}

function Day2Exercise() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [featureEnabled, setFeatureEnabled] = useState(false);
  const [activities, setActivities] = useState([
    createEntry("Initialized Day 2 State & Effects app"),
  ]);

  const addActivity = (message) => {
    setActivities((prev) => [createEntry(message), ...prev].slice(0, 12));
  };

  // Effect 1: synchronize document.title with counter state
  useEffect(() => {
    document.title = `Count: ${count} | Day 2 React`;

    return () => {
      document.title = "Day 2 — State, Events & Effects";
    };
  }, [count]);

  const handleCounterUpdate = (updater, label) => {
    setCount((prev) => {
      const next = Math.max(0, updater(prev));
      return next;
    });
    addActivity(label);
  };

  const handleReset = () => {
    setCount(0);
    addActivity("Counter reset to 0");
  };

  const handleToggleMessage = () => {
    const nextValue = !showMessage;
    setShowMessage(nextValue);
    addActivity(nextValue ? "Message shown" : "Message hidden");
  };

  const handleToggleFeature = () => {
    const nextValue = !featureEnabled;
    setFeatureEnabled(nextValue);
    addActivity(nextValue ? "Focus Mode turned ON" : "Focus Mode turned OFF");
  };

  return (
    <main className="container">
      <div className="grid">
        <CounterControl
          count={count}
          step={step}
          onStepChange={setStep}
          onUpdate={handleCounterUpdate}
          onReset={handleReset}
        />

        <LiveInput name={name} onNameChange={setName} />

        <ToggleFeature
          showMessage={showMessage}
          onToggleMessage={handleToggleMessage}
          featureEnabled={featureEnabled}
          onToggleFeature={handleToggleFeature}
        />

        <IntervalTimer onLog={addActivity} />
      </div>

      <ActivityList
        activities={activities}
        onClear={() => setActivities([])}
      />
    </main>
  );
}

export default Day2Exercise;
