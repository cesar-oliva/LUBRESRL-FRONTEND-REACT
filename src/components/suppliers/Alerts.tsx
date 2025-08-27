import React from "react";
import { Message } from "./types";

interface Props {
  messages: Message[];
}

export default function Alerts({ messages }: Props) {
  if (!messages || messages.length === 0) return null;

  return (
    <>
      {messages.map((msg, idx) => (
        <div
          key={idx}
          id="alert"
          className={`alert alert-${msg.tags} alert-dismissible fade show`}
          role="alert"
        >
          <strong>Message:</strong> {msg.text}
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="alert"
            aria-label="Close"
          ></button>
        </div>
      ))}
    </>
  );
}
