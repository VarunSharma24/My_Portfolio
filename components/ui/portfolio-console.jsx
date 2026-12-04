"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Terminal } from "lucide-react";

const commandList = ["help", "about", "projects", "skills", "achievements"];

function makeResponse(command, data) {
  const normalized = command.trim().toLowerCase().replace(/^\.\//, "");
  if (normalized === "help") {
    return [
      "Available commands:",
      "  about          profile and current approach",
      "  projects       published work and project links",
      "  skills         published skill groups",
      "  achievements  published milestones",
      "  clear          clear this session",
    ];
  }
  if (normalized === "about") {
    return [
      data.introduction || "Curious about cybersecurity, software, and practical AI.",
      "Approach: learn by building, test responsibly, keep iterating.",
    ];
  }
  if (normalized === "projects") {
    return data.projects.length
      ? data.projects.map(
          (item) => `${item.featured ? "★ " : "· "}${item.title} — ${item.short_description}`,
        )
      : ["No projects are published yet."];
  }
  if (normalized === "skills") {
    return data.groups.length
      ? data.groups.map(
          (group) =>
            `${group.name}: ${(group.skills || []).map((skill) => skill.name).join(" · ") || "No skills listed"}`,
        )
      : ["No skill groups are published yet."];
  }
  if (normalized === "achievements") {
    return data.achievements.length
      ? data.achievements.map((item) => `${item.achievement_date || "Milestone"} — ${item.title}`)
      : ["No achievements are published yet."];
  }
  return [`Command not found: ${normalized || "(empty)"}. Type help to see available commands.`];
}

export function PortfolioConsole({ profile, projects, groups, achievements }) {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([
    { command: "help", lines: makeResponse("help", { projects, groups, achievements }) },
  ]);
  const outputRef = useRef(null);
  const data = { introduction: profile.introduction, projects, groups, achievements };

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [history]);

  function run(rawCommand) {
    const value = rawCommand.trim();
    if (!value) return;
    if (value.toLowerCase() === "clear") {
      setHistory([]);
    } else {
      setHistory((items) =>
        [...items, { command: value, lines: makeResponse(value, data) }].slice(-8),
      );
    }
    setCommand("");
  }

  return (
    <section className="section console-section" aria-labelledby="console-title">
      <div className="container console-layout">
        <div className="console-intro">
          <span className="eyebrow">A small interactive field guide</span>
          <h2 className="section-title" id="console-title">
            Explore the work.
            <br />
            <em>One command at a time.</em>
          </h2>
          <p className="section-lead">
            A local portfolio console powered by the content on this page. It only understands the
            listed commands; nothing is run on a server or on your device.
          </p>
          <div className="console-shortcuts" aria-label="Available commands">
            {commandList.map((item) => (
              <button type="button" key={item} onClick={() => run(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="portfolio-terminal card">
          <header className="terminal-bar">
            <span className="terminal-title">
              <Terminal size={15} /> VARUN / PORTFOLIO SHELL
            </span>
            <span className="terminal-state">
              <i /> LOCAL SESSION
            </span>
          </header>
          <div
            className="terminal-output mono"
            ref={outputRef}
            aria-live="polite"
            aria-label="Console output"
          >
            <p className="terminal-welcome">
              Welcome. Type <b>help</b> to explore the published portfolio data.
            </p>
            {history.map((entry, index) => (
              <div className="terminal-entry" key={`${entry.command}-${index}`}>
                <p className="terminal-command">
                  <span>visitor@varun</span> ~ % {entry.command}
                </p>
                {entry.lines.map((line, lineIndex) => (
                  <p className="terminal-line" key={`${line}-${lineIndex}`}>
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <form
            className="terminal-form"
            onSubmit={(event) => {
              event.preventDefault();
              run(command);
            }}
          >
            <label className="sr-only" htmlFor="portfolio-command">
              Enter a portfolio command
            </label>
            <span aria-hidden="true">visitor@varun ~ %</span>
            <input
              id="portfolio-command"
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              placeholder="try projects"
              autoComplete="off"
              spellCheck="false"
            />
            <button type="submit" aria-label="Run command">
              <ArrowUpRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
