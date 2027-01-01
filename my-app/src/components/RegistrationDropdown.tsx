import RegistrationButtons from "@/components/RegistrationButtons";
import type { RegistrationAudience } from "@/lib/conference";

const defaultOptionClassName =
  "rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600";

const thailandOptionClassName =
  "rounded-xl bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-yellow-300";

const defaultOptionClassNames: Record<RegistrationAudience, string> = {
  thailand: thailandOptionClassName,
  indonesia: defaultOptionClassName,
  taiwan: defaultOptionClassName,
  vietnam: defaultOptionClassName,
  cambodia: defaultOptionClassName,
  other: defaultOptionClassName,
};

interface RegistrationDropdownProps {
  buttonClassName: string;
  panelClassName: string;
  optionClassName?: Partial<Record<RegistrationAudience, string>>;
  groupClass?: string;
  wrapperClassName?: string;
  ariaLabel?: Partial<Record<RegistrationAudience, string>>;
}

export default function RegistrationDropdown({
  buttonClassName,
  panelClassName,
  optionClassName,
  groupClass = "group",
  wrapperClassName = "relative",
  ariaLabel,
}: RegistrationDropdownProps) {
  // Determine the correct group-open class based on groupClass
  const chevronRotateClass = groupClass === "group"
    ? "group-open:rotate-180"
    : `${groupClass.replace("group", "group-open")}:rotate-180`;

  return (
    <details className={`${groupClass} ${wrapperClassName}`}>
      <summary className={buttonClassName}>
        <span>Register</span>
        <svg
          className={`h-4 w-4 transition-transform ${chevronRotateClass}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m6 9 6 6 6-6" />
        </svg>
      </summary>

      <div className={panelClassName}>
        <RegistrationButtons
          classNameByAudience={{ ...defaultOptionClassNames, ...optionClassName }}
          containerClassName="flex flex-col gap-2"
          ariaLabelByAudience={ariaLabel}
        />
      </div>
    </details>
  );
}
