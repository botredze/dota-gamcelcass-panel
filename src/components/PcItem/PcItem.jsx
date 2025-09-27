import React from "react";
import "./style.scss";

const PcItem = ({ pc }) => {
  const hasSession = pc.sessions && pc.sessions.length > 0;
  const session = hasSession ? pc.sessions[0] : null;

  let timeLeft = null;
  let displayTime = null;
  let backgroundColor = "#ffffff";

  if (session) {
    const stopTime = session.stop;
    const [datePart, timePart] = stopTime.split("T");
    const [stopYear, stopMonth, stopDay] = datePart.split("-").map(Number);
    const [stopHours, stopMinutes] = timePart.split(":").map(Number);

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    const currentDay = now.getDate();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();

    let stopTotalMinutes = stopHours * 60 + stopMinutes;
    let currentTotalMinutes = currentHours * 60 + currentMinutes;

    let isTomorrow = false;
    if (stopYear === currentYear && stopMonth === currentMonth) {
      if (stopDay > currentDay) {
        isTomorrow = true;
      }
    }

    if (isTomorrow) {
      stopTotalMinutes += 1440;
    }

    timeLeft = stopTotalMinutes - currentTotalMinutes;

    timeLeft = timeLeft < 1 ? "< 1 " : timeLeft;

    const remainingHours = Math.floor(timeLeft / 60);
    const remainingMinutes = timeLeft % 60;

    displayTime = `${remainingHours}ч ${remainingMinutes}мин`;

    if (timeLeft <= 20) {
      backgroundColor = "#ffcc00";
    } else {
      backgroundColor = "green";
    }
  }

  return (
    <div className="pcItem" style={{ backgroundColor }}>
      <p>{pc.number}</p>
      {hasSession && (
        <p className="timeLeft">
          {timeLeft <= 20 ? `${timeLeft} мин` : displayTime}
        </p>
      )}
    </div>
  );
};

export default PcItem;
