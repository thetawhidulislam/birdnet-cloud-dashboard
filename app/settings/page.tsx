"use client";

import { useState } from "react";
import { Topbar } from "@/components/Topbar";

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col items-start gap-2 py-3.5 border-b border-edge last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="text-sm text-ink">{label}</div>
        {hint && <div className="text-xs text-inkFaint mt-0.5">{hint}</div>}
      </div>
      <div className="w-full sm:w-auto">{children}</div>
    </div>
  );
}

function TextInput({ defaultValue, placeholder }: { defaultValue?: string; placeholder?: string }) {
  return (
    <input
      defaultValue={defaultValue}
      placeholder={placeholder}
      className="bg-surface2 border border-edge rounded-md px-3 py-1.5 text-sm text-ink font-mono w-full sm:w-56 focus:border-gold outline-none"
    />
  );
}

function Toggle({ initial = false }: { initial?: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <button
      type="button"
      aria-label="Toggle setting"
      aria-pressed={on}
      onClick={() => setOn(!on)}
      className="relative h-10 w-11 sm:h-6"
    >
      <span
        className={`absolute inset-x-0 top-2.5 h-6 rounded-full transition-colors sm:top-0 ${
          on ? "bg-gold" : "bg-surface2 border border-edge"
        }`}
      />
      <span
        className={`absolute top-2.5 w-5 h-5 rounded-full bg-base transition-transform ${
          on ? "translate-x-5" : "translate-x-0.5"
        } sm:top-0.5`}
      />
    </button>
  );
}

export default function SettingsPage() {
  return (
    <>
      <Topbar title="Settings" subtitle="Configure BirdNET, BirdWeather, and your account" />
      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        <div className="panel p-5">
          <div className="eyebrow mb-2">BirdNET</div>
          <Field label="Minimum confidence" hint="Detections below this are discarded">
            <TextInput defaultValue="0.70" />
          </Field>
          <Field label="Sample length" hint="Recording window per upload">
            <TextInput defaultValue="5 sec" />
          </Field>
          <Field label="Upload interval" hint="Delay between recording cycles">
            <TextInput defaultValue="5 sec" />
          </Field>
        </div>

        <div className="panel p-5">
          <div className="eyebrow mb-2">BirdWeather</div>
          <Field label="Sync with BirdWeather">
            <Toggle initial />
          </Field>
          <Field label="Station token" hint="Used to authenticate uploads">
            <TextInput placeholder="••••••••••••" />
          </Field>
        </div>

        <div className="panel p-5">
          <div className="eyebrow mb-2">Appearance</div>
          <Field label="Dark mode" hint="Currently the only supported theme">
            <Toggle initial />
          </Field>
        </div>

        <div className="panel p-5">
          <div className="eyebrow mb-2">User account</div>
          <Field label="Email">
            <TextInput defaultValue="fozlearafat48@gmail.com" />
          </Field>
          <Field label="Password">
            <button className="min-h-10 text-xs text-sky hover:underline">Change password</button>
          </Field>
        </div>

        <div className="panel p-5 lg:col-span-2">
          <div className="eyebrow mb-2">Database</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mt-3">
            {["Users", "Devices", "Detections", "Species", "Audio Files", "Locations", "Settings", "Logs"].map(
              (table) => (
                <div
                  key={table}
                  className="text-xs font-mono text-inkDim border border-edge rounded-md px-3 py-2.5 text-center hover:border-sky hover:text-sky transition-colors cursor-pointer"
                >
                  {table}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
}
