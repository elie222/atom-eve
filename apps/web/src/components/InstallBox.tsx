import { useMemo, useState } from "react";
import { installCommand, installTargets } from "../lib/format";
import { ACC, FieldLabel, Segmented, Switch } from "./toggles";

interface Props {
  name: string;
  targets: string[];
}

export default function InstallBox({ name, targets }: Props) {
  const frameworks = installTargets(targets);

  const [active, setActive] = useState(frameworks[0]);
  const [slack, setSlack] = useState(true);
  const [copied, setCopied] = useState(false);

  const slackApplies = active === "eve";

  const cmds = useMemo(() => {
    const map: Record<string, string> = {};
    for (const t of frameworks) map[t] = installCommand(name, t, t === "eve" ? slack : true);
    return map;
  }, [name, frameworks, slack]);

  const copy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(cmds[active]);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      id="install"
      className="mt-3 border-2 border-edge bg-code"
      style={{ boxShadow: "5px 5px 0 rgba(0,0,0,0.4)" }}
    >
      <div className="flex flex-wrap items-center gap-[10px] border-b-2 border-edgedim px-4 py-[11px]">
        <FieldLabel className="mr-1 ">OR USE THE CLI</FieldLabel>
        {slackApplies && (
          <>
            <FieldLabel className="ml-auto ">SLACK</FieldLabel>
            <Switch
              checked={slack}
              ariaLabel="Install with Slack"
              onChange={() => {
                setSlack((on) => !on);
                setCopied(false);
              }}
            />
          </>
        )}
        <FieldLabel className={slackApplies ? "" : "ml-auto "}>TARGET</FieldLabel>
        <Segmented
          options={frameworks}
          value={active}
          ariaLabel="Install target"
          onChange={(t) => {
            setActive(t);
            setCopied(false);
          }}
        />
      </div>
      <div className="flex items-center gap-[14px] px-[18px] py-4">
        <span className="font-mono text-[15px] text-green">$</span>
        <span className="flex-1 overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[14px] text-ink">
          {cmds[active]}
        </span>
        <button
          onClick={copy}
          className="arcade-btn flex-none cursor-pointer whitespace-nowrap px-[13px] py-[10px] font-pixel text-[8px] leading-[1.5] tracking-[0.04em] text-[#0b0820]"
          style={{ background: ACC, boxShadow: "3px 3px 0 rgba(0,0,0,0.4)" }}
        >
          {copied ? "COPIED ✓" : "COPY"}
        </button>
      </div>
    </div>
  );
}
